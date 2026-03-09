<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Middleware\AuditLogger;
use App\Models\Product;
use App\Models\ProductVariant;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class ProductController extends Controller
{
    public function index(Request $request)
    {
        $query = Product::with(['category', 'variants'])
            ->when($request->branch_id, fn($q) => $q->where('branch_id', $request->branch_id))
            ->when($request->category_id, fn($q) => $q->where('category_id', $request->category_id))
            ->when($request->status, fn($q) => $q->where('status', $request->status))
            ->when($request->search, fn($q) => $q->where(function ($q) use ($request) {
                $q->where('name', 'like', "%{$request->search}%")
                  ->orWhere('sku', 'like', "%{$request->search}%")
                  ->orWhere('barcode', 'like', "%{$request->search}%");
            }));

        return response()->json($query->paginate($request->per_page ?? 20));
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'branch_id'       => 'required|exists:branches,id',
            'category_id'     => 'nullable|exists:categories,id',
            'name'            => 'required|string|max:255',
            'description'     => 'nullable|string',
            'sku'             => 'required|string|unique:products,sku',
            'barcode'         => 'nullable|string|unique:products,barcode',
            'cost_price'      => 'required|numeric|min:0',
            'selling_price'   => 'required|numeric|min:0',
            'stock_quantity'  => 'integer|min:0',
            'min_stock_alert' => 'integer|min:0',
            'unit'            => 'string|max:20',
            'image'           => 'nullable|string',
            'status'          => 'in:active,inactive',
            'variants'        => 'nullable|array',
            'variants.*.name' => 'required_with:variants|string',
            'variants.*.sku'  => 'required_with:variants|string|unique:product_variants,sku',
            'variants.*.price'=> 'nullable|numeric',
            'variants.*.stock'=> 'nullable|integer',
        ]);

        $data['slug'] = Str::slug($data['name']) . '-' . Str::random(5);
        $variants = $data['variants'] ?? [];
        unset($data['variants']);

        $product = Product::create($data);

        foreach ($variants as $v) {
            $product->variants()->create($v);
        }

        AuditLogger::log('product.created', 'Product', $product->id, null, $product->toArray());

        return response()->json($product->load(['category', 'variants']), 201);
    }

    public function show(Product $product)
    {
        return response()->json($product->load(['category', 'variants', 'inventory']));
    }

    public function update(Request $request, Product $product)
    {
        $oldValues = $product->toArray();

        $data = $request->validate([
            'category_id'     => 'nullable|exists:categories,id',
            'name'            => 'sometimes|string|max:255',
            'description'     => 'nullable|string',
            'sku'             => "sometimes|string|unique:products,sku,{$product->id}",
            'barcode'         => "nullable|string|unique:products,barcode,{$product->id}",
            'cost_price'      => 'sometimes|numeric|min:0',
            'selling_price'   => 'sometimes|numeric|min:0',
            'stock_quantity'  => 'sometimes|integer|min:0',
            'min_stock_alert' => 'sometimes|integer|min:0',
            'unit'            => 'sometimes|string|max:20',
            'image'           => 'nullable|string',
            'status'          => 'in:active,inactive',
        ]);

        if (isset($data['name'])) {
            $data['slug'] = Str::slug($data['name']) . '-' . Str::random(5);
        }

        $product->update($data);
        AuditLogger::log('product.updated', 'Product', $product->id, $oldValues, $data);

        return response()->json($product->load(['category', 'variants']));
    }

    public function destroy(Product $product)
    {
        $product->delete();
        AuditLogger::log('product.deleted', 'Product', $product->id);
        return response()->json(['message' => 'Product deleted.']);
    }

    // Variant management
    public function storeVariant(Request $request, Product $product)
    {
        $data = $request->validate([
            'name'       => 'required|string',
            'attributes' => 'nullable|array',
            'sku'        => 'required|string|unique:product_variants,sku',
            'barcode'    => 'nullable|string|unique:product_variants,barcode',
            'price'      => 'nullable|numeric',
            'stock'      => 'nullable|integer',
            'is_active'  => 'boolean',
        ]);

        $variant = $product->variants()->create($data);
        return response()->json($variant, 201);
    }

    public function updateVariant(Request $request, Product $product, ProductVariant $variant)
    {
        $data = $request->validate([
            'name'       => 'sometimes|string',
            'attributes' => 'nullable|array',
            'sku'        => "sometimes|string|unique:product_variants,sku,{$variant->id}",
            'barcode'    => "nullable|string|unique:product_variants,barcode,{$variant->id}",
            'price'      => 'nullable|numeric',
            'stock'      => 'nullable|integer',
            'is_active'  => 'boolean',
        ]);

        $variant->update($data);
        return response()->json($variant);
    }

    public function destroyVariant(Product $product, ProductVariant $variant)
    {
        $variant->delete();
        return response()->json(['message' => 'Variant deleted.']);
    }

    // Barcode lookup for POS
    public function findByBarcode(Request $request)
    {
        $request->validate(['barcode' => 'required|string']);

        $product = Product::with(['category', 'variants'])
            ->where('barcode', $request->barcode)
            ->orWhereHas('variants', fn($q) => $q->where('barcode', $request->barcode))
            ->first();

        if (!$product) {
            return response()->json(['message' => 'Product not found.'], 404);
        }

        return response()->json($product);
    }
}
