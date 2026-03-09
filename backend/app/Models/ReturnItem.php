<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ReturnItem extends Model
{
    protected $table = 'return_items';
    protected $fillable = ['return_id', 'product_id', 'product_variant_id', 'product_name', 'quantity', 'unit_price', 'total_price'];
    protected $casts = ['unit_price' => 'decimal:2', 'total_price' => 'decimal:2'];

    public function saleReturn() { return $this->belongsTo(SaleReturn::class, 'return_id'); }
    public function product()    { return $this->belongsTo(Product::class); }
}
