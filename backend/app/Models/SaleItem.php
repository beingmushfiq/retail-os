<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SaleItem extends Model
{
    protected $fillable = [
        'sale_id', 'product_id', 'product_variant_id',
        'product_name', 'product_sku', 'quantity',
        'unit_price', 'discount', 'total_price',
    ];

    protected $casts = ['unit_price' => 'decimal:2', 'discount' => 'decimal:2', 'total_price' => 'decimal:2'];

    public function sale()    { return $this->belongsTo(Sale::class); }
    public function product() { return $this->belongsTo(Product::class); }
    public function variant() { return $this->belongsTo(ProductVariant::class, 'product_variant_id'); }
}
