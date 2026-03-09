<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Purchase extends Model
{
    protected $fillable = [
        'branch_id', 'supplier_id', 'user_id', 'reference',
        'total_amount', 'payment_status', 'status', 'purchase_date', 'note',
    ];

    protected $casts = ['total_amount' => 'decimal:2', 'purchase_date' => 'date'];

    public function branch()   { return $this->belongsTo(Branch::class); }
    public function supplier() { return $this->belongsTo(Supplier::class); }
    public function user()     { return $this->belongsTo(User::class); }
    public function items()    { return $this->hasMany(PurchaseItem::class); }
}
