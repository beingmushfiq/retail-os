<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Product;
use App\Models\Category;
use App\Models\Branch;

class StorefrontSeeder extends Seeder
{
    public function run(): void
    {
        $branch = Branch::first() ?? Branch::create(['name' => 'Main Hub', 'address' => 'Silicon Valley']);
        
        $electronics = Category::create(['name' => 'Electronics', 'slug' => 'electronics']);
        $fashion = Category::create(['name' => 'Fashion', 'slug' => 'fashion']);
        $minimal = Category::create(['name' => 'Minimal Systems', 'slug' => 'minimal-systems']);

        // Electronics
        Product::create([
            'name' => 'Warp Processor X1',
            'slug' => 'warp-processor-x1',
            'category_id' => $electronics->id,
            'cost_price' => 800.00,
            'selling_price' => 1299.99,
            'sku' => 'ELEC-WRP-X1',
            'branch_id' => $branch->id,
            'description' => 'Quantum-grade processing unit for high-fidelity computing.',
            'stock_quantity' => 50
        ]);

        // Fashion
        Product::create([
            'name' => 'Silk Editorial Gown',
            'slug' => 'silk-editorial-gown',
            'category_id' => $fashion->id,
            'cost_price' => 200.00,
            'selling_price' => 850.00,
            'sku' => 'FSH-SLK-GWN',
            'branch_id' => $branch->id,
            'description' => 'A masterpiece of editorial fashion, handcrafted in Paris.',
            'stock_quantity' => 12
        ]);

        // Minimal
        Product::create([
            'name' => 'Core Minimalist Desk',
            'slug' => 'core-minimalist-desk',
            'category_id' => $minimal->id,
            'cost_price' => 150.00,
            'selling_price' => 450.00,
            'sku' => 'MIN-DSK-01',
            'branch_id' => $branch->id,
            'description' => 'Utilitarian perfection. No compromise on stability.',
            'stock_quantity' => 25
        ]);
    }
}
