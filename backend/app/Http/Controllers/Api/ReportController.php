<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Sale;
use App\Models\SaleItem;
use App\Models\Purchase;
use App\Models\Expense;
use App\Models\Product;
use App\Models\AuditLog;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ReportController extends Controller
{
    private function dateFilter(Request $request, $query)
    {
        return $query
            ->when($request->branch_id, fn($q) => $q->where(
                fn($q2) => $q2->where('branch_id', $request->branch_id)
            ))
            ->when($request->date_from, fn($q) => $q->whereDate('created_at', '>=', $request->date_from))
            ->when($request->date_to, fn($q) => $q->whereDate('created_at', '<=', $request->date_to));
    }

    public function sales(Request $request)
    {
        $query = Sale::with('customer')
            ->when($request->branch_id, fn($q) => $q->where('branch_id', $request->branch_id))
            ->when($request->date_from, fn($q) => $q->whereDate('created_at', '>=', $request->date_from))
            ->when($request->date_to, fn($q) => $q->whereDate('created_at', '<=', $request->date_to));

        $sales    = $query->get();
        $total    = $sales->sum('total_amount');
        $count    = $sales->count();
        $avgOrder = $count > 0 ? $total / $count : 0;

        return response()->json([
            'total_revenue'   => round($total, 2),
            'total_sales'     => $count,
            'average_order'   => round($avgOrder, 2),
            'by_payment_method' => $sales->groupBy('payment_method')->map->sum('total_amount'),
            'sales'           => $sales,
        ]);
    }

    public function productSales(Request $request)
    {
        $query = SaleItem::with('product')
            ->when($request->branch_id, fn($q) => $q->whereHas('sale', fn($q2) => $q2->where('branch_id', $request->branch_id)))
            ->when($request->date_from, fn($q) => $q->whereHas('sale', fn($q2) => $q2->whereDate('created_at', '>=', $request->date_from)))
            ->when($request->date_to, fn($q) => $q->whereHas('sale', fn($q2) => $q2->whereDate('created_at', '<=', $request->date_to)))
            ->selectRaw('product_id, product_name, product_sku, SUM(quantity) as total_qty, SUM(total_price) as total_revenue')
            ->groupBy('product_id', 'product_name', 'product_sku')
            ->orderByDesc('total_revenue');

        return response()->json($query->get());
    }

    public function inventory(Request $request)
    {
        $query = Product::with('category')
            ->when($request->branch_id, fn($q) => $q->where('branch_id', $request->branch_id))
            ->when($request->low_stock, fn($q) => $q->whereRaw('stock_quantity <= min_stock_alert'));

        $products = $query->get();

        return response()->json([
            'total_products'   => $products->count(),
            'low_stock_count'  => $products->where('stock_quantity', '<=', DB::raw('min_stock_alert'))->count(),
            'total_stock_value'=> round($products->sum(fn($p) => $p->stock_quantity * $p->cost_price), 2),
            'products'         => $products,
        ]);
    }

    public function purchases(Request $request)
    {
        $query = Purchase::with(['supplier', 'items'])
            ->when($request->branch_id, fn($q) => $q->where('branch_id', $request->branch_id))
            ->when($request->date_from, fn($q) => $q->whereDate('purchase_date', '>=', $request->date_from))
            ->when($request->date_to, fn($q) => $q->whereDate('purchase_date', '<=', $request->date_to));

        $purchases = $query->get();

        return response()->json([
            'total_purchases'  => $purchases->count(),
            'total_cost'       => round($purchases->sum('total_amount'), 2),
            'purchases'        => $purchases,
        ]);
    }

    public function profit(Request $request)
    {
        $branchId = $request->branch_id;
        $dateFrom = $request->date_from;
        $dateTo   = $request->date_to;

        $salesQuery = Sale::when($branchId, fn($q) => $q->where('branch_id', $branchId))
            ->when($dateFrom, fn($q) => $q->whereDate('created_at', '>=', $dateFrom))
            ->when($dateTo, fn($q) => $q->whereDate('created_at', '<=', $dateTo));

        $expenseQuery = Expense::when($branchId, fn($q) => $q->where('branch_id', $branchId))
            ->when($dateFrom, fn($q) => $q->whereDate('expense_date', '>=', $dateFrom))
            ->when($dateTo, fn($q) => $q->whereDate('expense_date', '<=', $dateTo));

        $totalRevenue  = $salesQuery->sum('total_amount');
        $totalDiscount = $salesQuery->sum('discount_amount');
        $totalExpenses = $expenseQuery->sum('amount');

        // Cost of goods sold (sum of cost_price * quantity for each sold item)
        $cogsSql = SaleItem::join('sales', 'sale_items.sale_id', '=', 'sales.id')
            ->join('products', 'sale_items.product_id', '=', 'products.id')
            ->when($branchId, fn($q) => $q->where('sales.branch_id', $branchId))
            ->when($dateFrom, fn($q) => $q->whereDate('sales.created_at', '>=', $dateFrom))
            ->when($dateTo, fn($q) => $q->whereDate('sales.created_at', '<=', $dateTo))
            ->sum(DB::raw('sale_items.quantity * products.cost_price'));

        $grossProfit = $totalRevenue - $cogsSql - $totalDiscount;
        $netProfit   = $grossProfit - $totalExpenses;

        return response()->json([
            'total_revenue'   => round($totalRevenue, 2),
            'total_discounts' => round($totalDiscount, 2),
            'cost_of_goods'   => round($cogsSql, 2),
            'gross_profit'    => round($grossProfit, 2),
            'total_expenses'  => round($totalExpenses, 2),
            'net_profit'      => round($netProfit, 2),
        ]);
    }

    public function auditLogs(Request $request)
    {
        $query = AuditLog::with('user')
            ->when($request->action, fn($q) => $q->where('action', 'like', "%{$request->action}%"))
            ->when($request->entity_type, fn($q) => $q->where('entity_type', $request->entity_type))
            ->orderByDesc('created_at');

        return response()->json($query->paginate($request->per_page ?? 30));
    }
}
