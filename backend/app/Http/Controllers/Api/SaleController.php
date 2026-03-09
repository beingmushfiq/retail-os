<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Middleware\AuditLogger;
use App\Models\Sale;
use App\Models\SaleItem;
use App\Models\Product;
use App\Models\Customer;
use App\Models\StockMovement;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class SaleController extends Controller
{
    public function index(Request $request)
    {
        $query = Sale::with(['customer', 'user', 'items'])
            ->when($request->branch_id, fn($q) => $q->where('branch_id', $request->branch_id))
            ->when($request->customer_id, fn($q) => $q->where('customer_id', $request->customer_id))
            ->when($request->date_from, fn($q) => $q->whereDate('created_at', '>=', $request->date_from))
            ->when($request->date_to, fn($q) => $q->whereDate('created_at', '<=', $request->date_to))
            ->orderByDesc('created_at');

        return response()->json($query->paginate($request->per_page ?? 20));
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'branch_id'       => 'required|exists:branches,id',
            'customer_id'     => 'nullable|exists:customers,id',
            'payment_method'  => 'required|in:cash,mobile,bank,card',
            'discount_amount' => 'nullable|numeric|min:0',
            'tax_amount'      => 'nullable|numeric|min:0',
            'amount_paid'     => 'required|numeric|min:0',
            'note'            => 'nullable|string',
            'items'           => 'required|array|min:1',
            'items.*.product_id'        => 'required|exists:products,id',
            'items.*.product_variant_id'=> 'nullable|exists:product_variants,id',
            'items.*.quantity'          => 'required|integer|min:1',
            'items.*.unit_price'        => 'required|numeric|min:0',
            'items.*.discount'          => 'nullable|numeric|min:0',
        ]);

        DB::transaction(function () use ($data, &$sale) {
            $subtotal       = collect($data['items'])->sum(fn($i) => ($i['quantity'] * $i['unit_price']) - ($i['discount'] ?? 0));
            $discountAmount = $data['discount_amount'] ?? 0;
            $taxAmount      = $data['tax_amount'] ?? 0;
            $totalAmount    = $subtotal - $discountAmount + $taxAmount;
            $changeAmount   = max(0, $data['amount_paid'] - $totalAmount);

            $sale = Sale::create([
                'branch_id'       => $data['branch_id'],
                'customer_id'     => $data['customer_id'] ?? null,
                'user_id'         => auth()->id(),
                'invoice_number'  => 'INV-' . strtoupper(Str::random(8)),
                'subtotal'        => $subtotal,
                'discount_amount' => $discountAmount,
                'tax_amount'      => $taxAmount,
                'total_amount'    => $totalAmount,
                'amount_paid'     => $data['amount_paid'],
                'change_amount'   => $changeAmount,
                'payment_method'  => $data['payment_method'],
                'status'          => 'completed',
                'note'            => $data['note'] ?? null,
            ]);

            foreach ($data['items'] as $item) {
                $product = Product::findOrFail($item['product_id']);

                SaleItem::create([
                    'sale_id'            => $sale->id,
                    'product_id'         => $product->id,
                    'product_variant_id' => $item['product_variant_id'] ?? null,
                    'product_name'       => $product->name,
                    'product_sku'        => $product->sku,
                    'quantity'           => $item['quantity'],
                    'unit_price'         => $item['unit_price'],
                    'discount'           => $item['discount'] ?? 0,
                    'total_price'        => ($item['quantity'] * $item['unit_price']) - ($item['discount'] ?? 0),
                ]);

                // Deduct stock
                $before = $product->stock_quantity;
                $after  = max(0, $before - $item['quantity']);
                $product->update(['stock_quantity' => $after]);

                StockMovement::create([
                    'product_id'      => $product->id,
                    'branch_id'       => $data['branch_id'],
                    'user_id'         => auth()->id(),
                    'type'            => 'sale',
                    'quantity'        => -$item['quantity'],
                    'quantity_before' => $before,
                    'quantity_after'  => $after,
                    'reference'       => $sale->invoice_number,
                ]);
            }

            // Update customer total_spent
            if ($data['customer_id'] ?? null) {
                Customer::find($data['customer_id'])->increment('total_spent', $totalAmount);
            }
        });

        AuditLogger::log('sale.created', 'Sale', $sale->id);

        return response()->json($sale->load(['items', 'customer', 'user']), 201);
    }

    public function show(Sale $sale)
    {
        return response()->json($sale->load(['items.product', 'items.variant', 'customer', 'user', 'returns']));
    }

    public function invoice(Sale $sale)
    {
        // Returns structured invoice data (PDF generation is client-side via jsPDF)
        return response()->json([
            'invoice_number'  => $sale->invoice_number,
            'date'            => $sale->created_at->format('Y-m-d H:i'),
            'cashier'         => $sale->user?->name,
            'customer'        => $sale->customer?->name ?? 'Walk-in Customer',
            'items'           => $sale->items->map(fn($i) => [
                'name'        => $i->product_name,
                'sku'         => $i->product_sku,
                'quantity'    => $i->quantity,
                'unit_price'  => $i->unit_price,
                'discount'    => $i->discount,
                'total'       => $i->total_price,
            ]),
            'subtotal'        => $sale->subtotal,
            'discount'        => $sale->discount_amount,
            'tax'             => $sale->tax_amount,
            'total'           => $sale->total_amount,
            'amount_paid'     => $sale->amount_paid,
            'change'          => $sale->change_amount,
            'payment_method'  => $sale->payment_method,
        ]);
    }
}
