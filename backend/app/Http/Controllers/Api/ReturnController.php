<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Middleware\AuditLogger;
use App\Models\SaleReturn;
use App\Models\ReturnItem;
use App\Models\Sale;
use App\Models\Product;
use App\Models\StockMovement;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class ReturnController extends Controller
{
    public function index(Request $request)
    {
        $query = SaleReturn::with(['sale', 'user', 'items'])
            ->when($request->branch_id, fn($q) => $q->where('branch_id', $request->branch_id))
            ->orderByDesc('created_at');

        return response()->json($query->paginate($request->per_page ?? 20));
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'sale_id'       => 'required|exists:sales,id',
            'branch_id'     => 'required|exists:branches,id',
            'refund_method' => 'required|in:cash,mobile,bank,store_credit',
            'reason'        => 'nullable|string',
            'items'         => 'required|array|min:1',
            'items.*.product_id'        => 'required|exists:products,id',
            'items.*.product_variant_id'=> 'nullable|exists:product_variants,id',
            'items.*.product_name'      => 'required|string',
            'items.*.quantity'          => 'required|integer|min:1',
            'items.*.unit_price'        => 'required|numeric|min:0',
        ]);

        DB::transaction(function () use ($data, &$saleReturn) {
            $totalRefund = collect($data['items'])->sum(fn($i) => $i['quantity'] * $i['unit_price']);

            $saleReturn = SaleReturn::create([
                'sale_id'       => $data['sale_id'],
                'branch_id'     => $data['branch_id'],
                'user_id'       => auth()->id(),
                'return_number' => 'RET-' . strtoupper(Str::random(8)),
                'total_refund'  => $totalRefund,
                'refund_method' => $data['refund_method'],
                'reason'        => $data['reason'] ?? null,
            ]);

            foreach ($data['items'] as $item) {
                ReturnItem::create([
                    'return_id'          => $saleReturn->id,
                    'product_id'         => $item['product_id'],
                    'product_variant_id' => $item['product_variant_id'] ?? null,
                    'product_name'       => $item['product_name'],
                    'quantity'           => $item['quantity'],
                    'unit_price'         => $item['unit_price'],
                    'total_price'        => $item['quantity'] * $item['unit_price'],
                ]);

                // Restock product
                $product = Product::find($item['product_id']);
                $before  = $product->stock_quantity;
                $after   = $before + $item['quantity'];
                $product->update(['stock_quantity' => $after]);

                StockMovement::create([
                    'product_id'      => $product->id,
                    'branch_id'       => $data['branch_id'],
                    'user_id'         => auth()->id(),
                    'type'            => 'return',
                    'quantity'        => $item['quantity'],
                    'quantity_before' => $before,
                    'quantity_after'  => $after,
                    'reference'       => $saleReturn->return_number,
                ]);
            }

            // Mark original sale as refunded
            Sale::find($data['sale_id'])->update(['status' => 'refunded']);
        });

        AuditLogger::log('return.created', 'SaleReturn', $saleReturn->id);

        return response()->json($saleReturn->load(['items', 'sale']), 201);
    }

    public function show(SaleReturn $return)
    {
        return response()->json($return->load(['items.product', 'sale', 'user']));
    }
}
