<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\BranchController;
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\InventoryController;
use App\Http\Controllers\Api\CustomerController;
use App\Http\Controllers\Api\SupplierController;
use App\Http\Controllers\Api\PurchaseController;
use App\Http\Controllers\Api\SaleController;
use App\Http\Controllers\Api\ReturnController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\ExpenseController;
use App\Http\Controllers\Api\ReportController;

/*
|--------------------------------------------------------------------------
| Public Routes
|--------------------------------------------------------------------------
*/
Route::post('/auth/login', [AuthController::class, 'login']);

// Public storefront routes (e-commerce templates)
Route::get('/store/products', [ProductController::class, 'index']);
Route::get('/store/products/{product}', [ProductController::class, 'show']);
Route::get('/store/categories', [CategoryController::class, 'index']);
Route::post('/store/orders', [OrderController::class, 'store']);

/*
|--------------------------------------------------------------------------
| Protected Routes
|--------------------------------------------------------------------------
*/
Route::middleware('auth:sanctum')->group(function () {

    // Auth
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::get('/auth/me', [AuthController::class, 'me']);

    // Branches (admin only)
    Route::middleware('role:admin')->group(function () {
        Route::apiResource('branches', BranchController::class)->except(['destroy']);
        Route::apiResource('users', UserController::class)->except(['destroy']);
        Route::get('/roles', [UserController::class, 'roles']);
    });

    // Categories
    Route::apiResource('categories', CategoryController::class);

    // Products
    Route::get('/products/barcode', [ProductController::class, 'findByBarcode']);
    Route::apiResource('products', ProductController::class);
    Route::post('/products/{product}/variants', [ProductController::class, 'storeVariant']);
    Route::put('/products/{product}/variants/{variant}', [ProductController::class, 'updateVariant']);
    Route::delete('/products/{product}/variants/{variant}', [ProductController::class, 'destroyVariant']);

    // Inventory
    Route::get('/inventory', [InventoryController::class, 'index']);
    Route::get('/inventory/movements', [InventoryController::class, 'movements']);
    Route::post('/inventory/adjust', [InventoryController::class, 'adjust']);

    // Customers
    Route::apiResource('customers', CustomerController::class);

    // Suppliers
    Route::apiResource('suppliers', SupplierController::class);

    // Purchases
    Route::get('/purchases', [PurchaseController::class, 'index']);
    Route::post('/purchases', [PurchaseController::class, 'store']);
    Route::get('/purchases/{purchase}', [PurchaseController::class, 'show']);

    // POS Sales
    Route::get('/sales', [SaleController::class, 'index']);
    Route::post('/sales', [SaleController::class, 'store']);
    Route::get('/sales/{sale}', [SaleController::class, 'show']);
    Route::get('/sales/{sale}/invoice', [SaleController::class, 'invoice']);

    // Returns
    Route::get('/returns', [ReturnController::class, 'index']);
    Route::post('/returns', [ReturnController::class, 'store']);
    Route::get('/returns/{return}', [ReturnController::class, 'show']);

    // Orders (admin management)
    Route::get('/orders', [OrderController::class, 'index']);
    Route::get('/orders/{order}', [OrderController::class, 'show']);
    Route::patch('/orders/{order}/status', [OrderController::class, 'updateStatus']);

    // Expenses
    Route::get('/expenses', [ExpenseController::class, 'index']);
    Route::post('/expenses', [ExpenseController::class, 'store']);
    Route::delete('/expenses/{expense}', [ExpenseController::class, 'destroy']);

    // Reports
    Route::prefix('reports')->group(function () {
        Route::get('/sales', [ReportController::class, 'sales']);
        Route::get('/product-sales', [ReportController::class, 'productSales']);
        Route::get('/inventory', [ReportController::class, 'inventory']);
        Route::get('/purchases', [ReportController::class, 'purchases']);
        Route::get('/profit', [ReportController::class, 'profit']);
    });

    // Audit Logs (admin only)
    Route::middleware('role:admin')->group(function () {
        Route::get('/audit-logs', [ReportController::class, 'auditLogs']);
    });
});
