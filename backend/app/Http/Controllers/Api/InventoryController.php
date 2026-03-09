<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Inventory;
use App\Models\StockMovement;
use App\Models\Product;
use App\Http\Middleware\AuditLogger;
use Illuminate\Http\Request;

class InventoryController extends Controller
{
    public function index(Request $request)
    {
        $query = Product::with(['inventory', 'category'])
            ->when($request->branch_id, fn($q) => $q->where('branch_id', $request->branch_id))
            ->when($request->low_stock, fn($q) => $q->whereRaw('stock_quantity <= min_stock_alert'));

        return response()->json($query->paginate($request->per_page ?? 20));
    }

    public function movements(Request $request)
    {
        $query = StockMovement::with(['product', 'user', 'branch'])
            ->when($request->branch_id, fn($q) => $q->where('branch_id', $request->branch_id))
            ->when($request->product_id, fn($q) => $q->where('product_id', $request->product_id))
            ->when($request->type, fn($q) => $q->where('type', $request->type))
            ->orderByDesc('created_at');

        return response()->json($query->paginate($request->per_page ?? 30));
    }

    public function adjust(Request $request)
    {
        $data = $request->validate([
            'product_id' => 'required|exists:products,id',
            'branch_id'  => 'required|exists:branches,id',
            'quantity'   => 'required|integer',
            'note'       => 'nullable|string',
        ]);

        $product = Product::findOrFail($data['product_id']);
        $before  = $product->stock_quantity;
        $after   = max(0, $before + $data['quantity']);

        $product->update(['stock_quantity' => $after]);

        StockMovement::create([
            'product_id'      => $product->id,
            'branch_id'       => $data['branch_id'],
            'user_id'         => auth()->id(),
            'type'            => 'adjustment',
            'quantity'        => $data['quantity'],
            'quantity_before' => $before,
            'quantity_after'  => $after,
            'note'            => $data['note'] ?? null,
        ]);

        AuditLogger::log('stock.adjusted', 'Product', $product->id, ['stock' => $before], ['stock' => $after]);

        return response()->json(['message' => 'Stock adjusted.', 'new_quantity' => $after]);
    }
}
