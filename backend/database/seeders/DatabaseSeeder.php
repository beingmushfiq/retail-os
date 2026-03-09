<?php

namespace Database\Seeders;

use App\Models\Branch;
use App\Models\Role;
use App\Models\User;
use App\Models\Customer;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Create default branch
        $branch = Branch::updateOrCreate(
            ['name' => 'Main Branch'],
            [
                'address' => '1 Main Street, City',
                'phone'   => '+1-000-000-0000',
            ]
        );

        // Create roles with permissions
        $adminRole = Role::firstOrCreate(
            ['name' => 'admin'],
            ['permissions' => ['*']]
        );

        $managerRole = Role::firstOrCreate(
            ['name' => 'manager'],
            ['permissions' => [
                'manage_products', 'manage_inventory', 'create_sales',
                'view_reports', 'manage_purchases', 'manage_customers', 'manage_suppliers',
            ]]
        );

        $cashierRole = Role::firstOrCreate(
            ['name' => 'cashier'],
            ['permissions' => ['create_sales', 'manage_customers']]
        );

        // Create admin user
        User::updateOrCreate(
            ['email' => 'admin@retailos.com'],
            [
                'branch_id' => $branch->id,
                'role_id'   => $adminRole->id,
                'name'      => 'Administrator',
                'password'  => Hash::make('admin123'),
                'is_active' => true,
            ]
        );

        // Create manager user
        User::updateOrCreate(
            ['email' => 'manager@retailos.com'],
            [
                'branch_id' => $branch->id,
                'role_id'   => $managerRole->id,
                'name'      => 'Store Manager',
                'password'  => Hash::make('manager123'),
                'is_active' => true,
            ]
        );

        // Create cashier user
        User::updateOrCreate(
            ['email' => 'cashier@retailos.com'],
            [
                'branch_id' => $branch->id,
                'role_id'   => $cashierRole->id,
                'name'      => 'Cashier One',
                'password'  => Hash::make('cashier123'),
                'is_active' => true,
            ]
        );

        // Create categories
        $electronics = \App\Models\Category::create(['name' => 'Electronics', 'slug' => 'electronics', 'is_active' => true]);
        $fashion = \App\Models\Category::create(['name' => 'Fashion', 'slug' => 'fashion', 'is_active' => true]);
        $home = \App\Models\Category::create(['name' => 'Home & Living', 'slug' => 'home-living', 'is_active' => true]);

        // Create sample products
        $products = [
            ['name' => 'HyperX Cloud II', 'sku' => 'HYP-CLD-2', 'barcode' => '12345678001', 'category_id' => $electronics->id, 'cost_price' => 65.00, 'selling_price' => 99.99, 'stock' => 50],
            ['name' => 'Logitech G502', 'sku' => 'LOG-G502', 'barcode' => '12345678002', 'category_id' => $electronics->id, 'cost_price' => 40.00, 'selling_price' => 79.99, 'stock' => 120],
            ['name' => 'Sony WH-1000XM4', 'sku' => 'SNY-XM4', 'barcode' => '12345678003', 'category_id' => $electronics->id, 'cost_price' => 200.00, 'selling_price' => 349.99, 'stock' => 30],
            ['name' => 'Cotton Crew T-Shirt', 'sku' => 'FSH-TSH-1', 'barcode' => '22345678001', 'category_id' => $fashion->id, 'cost_price' => 10.00, 'selling_price' => 24.99, 'stock' => 200],
            ['name' => 'Slim Fit Denim', 'sku' => 'FSH-DNM-1', 'barcode' => '22345678002', 'category_id' => $fashion->id, 'cost_price' => 25.00, 'selling_price' => 59.99, 'stock' => 85],
            ['name' => 'Minimalist Desk Lamp', 'sku' => 'HOM-LMP-1', 'barcode' => '32345678001', 'category_id' => $home->id, 'cost_price' => 15.00, 'selling_price' => 45.00, 'stock' => 45],
            ['name' => 'Ergonomic Office Chair', 'sku' => 'HOM-CHR-1', 'barcode' => '32345678002', 'category_id' => $home->id, 'cost_price' => 120.00, 'selling_price' => 249.00, 'stock' => 15],
        ];

        foreach ($products as $p) {
            \App\Models\Product::create([
                'branch_id' => $branch->id,
                'category_id' => $p['category_id'],
                'name' => $p['name'],
                'slug' => \Illuminate\Support\Str::slug($p['name']),
                'sku' => $p['sku'],
                'barcode' => $p['barcode'],
                'cost_price' => $p['cost_price'],
                'selling_price' => $p['selling_price'],
                'stock_quantity' => $p['stock'],
                'min_stock_alert' => 10,
                'status' => 'active'
            ]);
        }

        // Create sample customers
        $c1 = Customer::create(['name' => 'John Doe', 'phone' => '555-0101', 'email' => 'john@example.com']);
        $c2 = Customer::create(['name' => 'Jane Smith', 'phone' => '555-0102', 'email' => 'jane@example.com']);
        $c3 = Customer::create(['name' => 'Tech Corp', 'phone' => '555-0103', 'email' => 'info@techcorp.com']);

        // Generate sales history (last 30 days)
        $dbProducts = \App\Models\Product::all();
        for ($i = 0; $i < 40; $i++) {
            $sale = \App\Models\Sale::create([
                'branch_id' => $branch->id,
                'user_id' => 1,
                'customer_id' => rand(1, 3),
                'invoice_no' => 'INV-' . strtoupper(\Illuminate\Support\Str::random(6)),
                'total_amount' => 0,
                'discount_amount' => 0,
                'tax_amount' => 0,
                'payment_method' => ['cash', 'card', 'transfer'][rand(0, 2)],
                'status' => 'completed',
                'created_at' => now()->subDays(rand(1, 30)),
            ]);

            $itemsCount = rand(1, 3);
            $totalSale = 0;
            for ($j = 0; $j < $itemsCount; $j++) {
                $p = $dbProducts->random();
                $qty = rand(1, 2);
                $totalItem = $p->selling_price * $qty;
                $sale->items()->create([
                    'product_id' => $p->id,
                    'product_name' => $p->name,
                    'product_sku' => $p->sku,
                    'quantity' => $qty,
                    'unit_price' => $p->selling_price,
                    'total_price' => $totalItem,
                ]);
                $totalSale += $totalItem;
            }
            $sale->update(['total_amount' => $totalSale, 'tax_amount' => $totalSale * 0.05]);
        }

        $this->command->info('✅ Retail OS seeded successfully!');
        $this->command->info('   Admin: admin@retailos.com / admin123');
        $this->command->info('   Manager: manager@retailos.com / manager123');
        $this->command->info('   Cashier: cashier@retailos.com / cashier123');
    }
}
