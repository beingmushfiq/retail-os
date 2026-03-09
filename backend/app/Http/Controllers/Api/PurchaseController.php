<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Middleware\AuditLogger;
use App\Models\Purchase;
use App\Models\PurchaseItem;
use App\Models\Product;
use App\Models\StockMovement;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class PurchaseController extends Controller
{
    public function index(Request $request)
    {
        $query = Purchase::with(['supplier', 'user', 'items.product'])
            ->when($request->branch_id, fn($q) => $q->where('branch_id', $request->branch_id))
            ->when($request->supplier_id, fn($q) => $q->where('supplier_id', $request->supplier_id))
            ->when($request->date_from, fn($q) => $q->whereDate('purchase_date', '>=', $request->date_from))
            ->when($request->date_to, fn($q) => $q->whereDate('purchase_date', '<=', $request->date_to))
            ->orderByDesc('created_at');

        return response()->json($query->paginate($request->per_page ?? 20));
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'branch_id'       => 'required|exists:branches,id',
            'supplier_id'     => 'nullable|exists:suppliers,id',
            'purchase_date'   => 'required|date',
            'payment_status'  => 'in:paid,unpaid,partial',
            'note'            => 'nullable|string',
            'items'           => 'required|array|min:1',
            'items.*.product_id'        => 'required|exists:products,id',
            'items.*.product_variant_id'=> 'nullable|exists:product_variants,id',
            'items.*.quantity'          => 'required|integer|min:1',
            'items.*.unit_cost'         => 'required|numeric|min:0',
        ]);

        DB::transaction(function () use ($data, &$purchase) {
            $totalAmount = collect($data['items'])->sum(fn($i) => $i['quantity'] * $i['unit_cost']);

            $purchase = Purchase::create([
                'branch_id'      => $data['branch_id'],
                'supplier_id'    => $data['supplier_id'] ?? null,
                'user_id'        => auth()->id(),
                'reference'      => 'PO-' . strtoupper(Str::random(8)),
                'total_amount'   => $totalAmount,
                'payment_status' => $data['payment_status'] ?? 'unpaid',
                'status'         => 'received',
                'purchase_date'  => $data['purchase_date'],
                'note'           => $data['note'] ?? null,
            ]);

            foreach ($data['items'] as $item) {
                PurchaseItem::create([
                    'purchase_id'        => $purchase->id,
                    'product_id'         => $item['product_id'],
                    'product_variant_id' => $item['product_variant_id'] ?? null,
                    'quantity'           => $item['quantity'],
                    'unit_cost'          => $item['unit_cost'],
                    'total_cost'         => $item['quantity'] * $item['unit_cost'],
                ]);

                // Auto-update stock
                $product = Product::find($item['product_id']);
                $before  = $product->stock_quantity;
                $after   = $before + $item['quantity'];
                $product->update(['stock_quantity' => $after, 'cost_price' => $item['unit_cost']]);

                StockMovement::create([
                    'product_id'      => $product->id,
                    'branch_id'       => $data['branch_id'],
                    'user_id'         => auth()->id(),
                    'type'            => 'purchase',
                    'quantity'        => $item['quantity'],
                    'quantity_before' => $before,
                    'quantity_after'  => $after,
                    'reference'       => $purchase->reference,
                ]);
            }
        });

        AuditLogger::log('purchase.created', 'Purchase', $purchase->id);

        return response()->json($purchase->load(['items.product', 'supplier']), 201);
    }

    public function show(Purchase $purchase)
    {
        return response()->json($purchase->load(['items.product', 'items.variant', 'supplier', 'user']));
    }
}
