# Database Schema Specification

## Migrations (11 total)

| File | Tables Created |
|---|---|
| `0001_01_01_000000_create_users_table` | `users`, `roles`, `branches`, `password_reset_tokens`, `sessions` |
| `0001_01_01_000001_create_cache_table` | `cache`, `cache_locks` |
| `0001_01_01_000002_create_jobs_table` | `jobs`, `job_batches`, `failed_jobs` |
| `2026_03_08_000001_create_products_table` | `categories`, `products`, `product_variants` |
| `2026_03_08_000002_create_inventory_table` | `inventory`, `stock_movements` |
| `2026_03_08_000003_create_customers_suppliers_table` | `customers`, `suppliers` |
| `2026_03_08_000004_create_purchases_table` | `purchases`, `purchase_items` |
| `2026_03_08_000005_create_sales_table` | `sales`, `sale_items` |
| `2026_03_08_000006_create_orders_table` | `orders`, `order_items` |
| `2026_03_08_000007_create_returns_expenses_auditlogs` | `sale_returns`, `return_items`, `expenses`, `audit_logs` |
| `2026_03_08_064011_create_personal_access_tokens_table` | `personal_access_tokens` |

---

## Table Groups

### Identity & Access
- `users`: Staff credentials, name, email, branch assignment, role.
- `roles`: Role definitions — `admin`, `manager`, `cashier`.
- `branches`: Physical store/warehouse locations for inventory segregation.

### Catalog
- `categories`: Hierarchical product groupings with slug and parent support.
- `products`: Base product — name, SKU, barcode, price, cost, category, status.
- `product_variants`: Optional size/color variants with distinct SKU and price.

### Inventory
- `inventory`: Current stock level per product per branch.
- `stock_movements`: Immutable append-only log of every stock change (add, remove, sale, purchase, transfer, return).

### Customers & Suppliers
- `customers`: Customer profiles with contact info and loyalty points.
- `suppliers`: Vendor profiles for purchase orders.

### Purchases (Procurement)
- `purchases`: Purchase order header (supplier, branch, total, status).
- `purchase_items`: Line items per purchase (product/variant, qty, cost).

### POS Sales
- `sales`: POS transaction header (cashier, branch, customer, totals, payment method).
- `sale_items`: Line items per sale (product/variant, qty, price, discount).

### E-commerce Orders
- `orders`: Customer-placed online orders (name, email, address, items, total, status).
- `order_items`: Line items per order (product/variant, qty, price snapshot).

### Returns & Refunds
- `sale_returns`: Return header linked to original sale.
- `return_items`: Individual items returned with quantity and refund amount.

### Finance & Audit
- `expenses`: Business expenditure records (category, amount, date, branch).
- `audit_logs`: Admin action tracking (user, action, model, old/new values, IP).

---

## Key Relationships

```
Products ──→ Categories (N:1)
ProductVariants ──→ Products (N:1)
Inventory ──→ Products + Branches (N:1 each)
StockMovements ──→ Products + Branches (reference log)
SaleItems ──→ Sales + Products (N:1 each)
OrderItems ──→ Orders + Products (N:1 each)
PurchaseItems ──→ Purchases + Products (N:1 each)
ReturnItems ──→ SaleReturns + Products (N:1 each)
Sales ──→ Users (cashier) + Branches + Customers (N:1 each)
```
