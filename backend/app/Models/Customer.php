<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Customer extends Model
{
    use SoftDeletes;
    protected $fillable = ['name', 'phone', 'email', 'address', 'total_spent', 'is_active'];
    protected $casts = ['is_active' => 'boolean', 'total_spent' => 'decimal:2'];

    public function sales()  { return $this->hasMany(Sale::class); }
    public function orders() { return $this->hasMany(Order::class); }
}
