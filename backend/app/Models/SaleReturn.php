<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SaleReturn extends Model
{
    protected $table = 'returns';

    protected $fillable = [
        'sale_id', 'branch_id', 'user_id', 'return_number',
        'total_refund', 'refund_method', 'reason',
    ];

    protected $casts = ['total_refund' => 'decimal:2'];

    public function sale()   { return $this->belongsTo(Sale::class); }
    public function branch() { return $this->belongsTo(Branch::class); }
    public function user()   { return $this->belongsTo(User::class); }
    public function items()  { return $this->hasMany(ReturnItem::class, 'return_id'); }
}
