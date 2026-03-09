<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Sale extends Model
{
    protected $fillable = [
        'branch_id', 'customer_id', 'user_id', 'invoice_number',
        'subtotal', 'discount_amount', 'tax_amount', 'total_amount',
        'amount_paid', 'change_amount', 'payment_method', 'status', 'note',
    ];

    protected $casts = [
        'subtotal'        => 'decimal:2',
        'discount_amount' => 'decimal:2',
        'tax_amount'      => 'decimal:2',
        'total_amount'    => 'decimal:2',
        'amount_paid'     => 'decimal:2',
        'change_amount'   => 'decimal:2',
    ];

    public function branch()   { return $this->belongsTo(Branch::class); }
    public function customer() { return $this->belongsTo(Customer::class); }
    public function user()     { return $this->belongsTo(User::class); }
    public function items()    { return $this->hasMany(SaleItem::class); }
    public function returns()  { return $this->hasMany(SaleReturn::class); }
}
