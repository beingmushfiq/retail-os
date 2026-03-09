<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Order extends Model
{
    protected $fillable = [
        'branch_id', 'customer_id', 'order_number',
        'customer_name', 'customer_phone', 'customer_email', 'shipping_address',
        'subtotal', 'shipping_cost', 'discount_amount', 'total_amount',
        'payment_status', 'payment_method', 'status', 'template_source', 'note', 'courier_tracking',
    ];

    protected $casts = [
        'subtotal'        => 'decimal:2',
        'shipping_cost'   => 'decimal:2',
        'discount_amount' => 'decimal:2',
        'total_amount'    => 'decimal:2',
    ];

    public function branch()   { return $this->belongsTo(Branch::class); }
    public function customer() { return $this->belongsTo(Customer::class); }
    public function items()    { return $this->hasMany(OrderItem::class); }
}
