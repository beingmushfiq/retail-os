# Database Schema Specification

## Core Tables

### Identity & Branch
- `users`: Staff credentials and metadata.
- `roles`: Role definitions (Admin, Manager, Cashier).
- `branches`: Physical locations for inventory segregation.

### Catalog
- `categories`: Hierarchical product groupings.
- `products`: Base product data, SKU, pricing.
- `product_variants`: Optional variants (Size, Color) with distinct SKUs.

### Inventory
- `inventory`: Current stock levels per product/branch.
- `stock_movements`: Immutable log of every add/remove/transfer.

### Transactions
- `sales`: POS transactions.
- `orders`: E-commerce orders.
- `return_items`: Linked to original sales/orders.

### Audit & Logs
- `audit_logs`: Administrative action tracking.
- `expenses`: Business expenditure logging.

## Relationship Diagram (High-Level)
- Products -> Categories (N:1)
- Inventory -> Products (1:1 per Branch)
- Sales/Orders -> Products (N:M via pivot)
