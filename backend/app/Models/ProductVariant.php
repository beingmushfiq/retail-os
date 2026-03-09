<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class ProductVariant extends Model
{
    use HasFactory;

    protected $fillable = ['product_id', 'name', 'attributes', 'sku', 'barcode', 'price', 'stock', 'is_active'];

    protected $casts = [
        'attributes' => 'array',
        'is_active'  => 'boolean',
        'price'      => 'decimal:2',
    ];

    public function product()
    {
        return $this->belongsTo(Product::class);
    }
}
