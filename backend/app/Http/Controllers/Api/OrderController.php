<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Middleware\AuditLogger;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class OrderController extends Controller
{
    public function index(Request $request)
    {
        $query = Order::with(['customer', 'items'])
            ->when($request->branch_id, fn($q) => $q->where('branch_id', $request->branch_id))
            ->when($request->status, fn($q) => $q->where('status', $request->status))
            ->when($request->payment_status, fn($q) => $q->where('payment_status', $request->payment_status))
            ->when($request->template_source, fn($q) => $q->where('template_source', $request->template_source))
            ->when($request->date_from, fn($q) => $q->whereDate('created_at', '>=', $request->date_from))
            ->when($request->date_to, fn($q) => $q->whereDate('created_at', '<=', $request->date_to))
            ->orderByDesc('created_at');

        return response()->json($query->paginate($request->per_page ?? 20));
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'branch_id'       => 'nullable|exists:branches,id',
            'customer_id'     => 'nullable|exists:customers,id',
            'customer_name'   => 'required|string',
            'customer_phone'  => 'nullable|string',
            'customer_email'  => 'nullable|email',
            'customer_address'=> 'nullable|string',
            'shipping_address'=> 'nullable|string',
            'payment_method'  => 'nullable|in:cash,mobile,bank,card,cod',
            'shipping_cost'   => 'nullable|numeric|min:0',
            'discount_amount' => 'nullable|numeric|min:0',
            'template_source' => 'nullable|string',
            'note'            => 'nullable|string',
            'items'           => 'required|array|min:1',
            'items.*.product_id'        => 'required|exists:products,id',
            'items.*.product_variant_id'=> 'nullable|exists:product_variants,id',
            'items.*.quantity'          => 'required|integer|min:1',
            'items.*.unit_price'        => 'required|numeric|min:0',
        ]);

        // Auto-assign first branch for public storefront orders
        if (empty($data['branch_id'])) {
            $data['branch_id'] = \App\Models\Branch::first()?->id ?? 1;
        }
        // Support 'customer_address' as alias for 'shipping_address'
        if (empty($data['shipping_address']) && !empty($data['customer_address'])) {
            $data['shipping_address'] = $data['customer_address'];
        }

        DB::transaction(function () use ($data, &$order) {
            $subtotal       = collect($data['items'])->sum(fn($i) => $i['quantity'] * $i['unit_price']);
            $shippingCost   = $data['shipping_cost'] ?? 0;
            $discountAmount = $data['discount_amount'] ?? 0;
            $totalAmount    = $subtotal + $shippingCost - $discountAmount;

            $order = Order::create([
                'branch_id'        => $data['branch_id'],
                'customer_id'      => $data['customer_id'] ?? null,
                'order_number'     => 'ORD-' . strtoupper(Str::random(8)),
                'customer_name'    => $data['customer_name'],
                'customer_phone'   => $data['customer_phone'] ?? null,
                'customer_email'   => $data['customer_email'] ?? null,
                'shipping_address' => $data['shipping_address'] ?? null,
                'subtotal'         => $subtotal,
                'shipping_cost'    => $shippingCost,
                'discount_amount'  => $discountAmount,
                'total_amount'     => $totalAmount,
                'payment_method'   => $data['payment_method'] ?? 'cod',
                'payment_status'   => 'pending',
                'status'           => 'pending',
                'template_source'  => $data['template_source'] ?? null,
                'note'             => $data['note'] ?? null,
            ]);

            foreach ($data['items'] as $item) {
                $product = Product::findOrFail($item['product_id']);
                OrderItem::create([
                    'order_id'           => $order->id,
                    'product_id'         => $product->id,
                    'product_variant_id' => $item['product_variant_id'] ?? null,
                    'product_name'       => $product->name,
                    'product_sku'        => $product->sku,
                    'quantity'           => $item['quantity'],
                    'unit_price'         => $item['unit_price'],
                    'total_price'        => $item['quantity'] * $item['unit_price'],
                ]);
            }
        });

        return response()->json($order->load(['items', 'customer']), 201);
    }

    public function show(Order $order)
    {
        return response()->json($order->load(['items.product', 'items.variant', 'customer']));
    }

    public function updateStatus(Request $request, Order $order)
    {
        $data = $request->validate([
            'status'         => 'sometimes|in:pending,processing,shipped,completed,cancelled',
            'payment_status' => 'sometimes|in:pending,paid,failed,refunded',
        ]);

        $order->update($data);
        AuditLogger::log('order.status_updated', 'Order', $order->id, null, $data);

        return response()->json($order);
    }
}
