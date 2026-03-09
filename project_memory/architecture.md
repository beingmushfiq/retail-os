# Architectural Specification

## Overview

Retail OS follows a **Headless E-commerce** architecture. A single Laravel 12 backend serves as the immutable Source of Truth for all data. Multiple decoupled React/Vite frontends consume this API — each with a distinct visual identity but sharing the same integration layer.

---

## System Components

### 1. Core API (`backend/`)
- **Framework**: Laravel 12
- **Database**: MySQL
- **Authentication**: Laravel Sanctum (token-based)
- **Key Features**:
  - Multi-branch inventory with real-time stock tracking
  - Full POS sales flow with receipt generation
  - E-commerce order pipeline (place → process → ship → complete)
  - Supplier & purchase management
  - Returns & refund processing
  - Role-based access control (`admin`, `manager`, `cashier`)
  - Comprehensive reporting & audit logs

### 2. Admin Dashboard (`admin/`)
- **Framework**: React 19 + Vite
- **State**: Context API
- **Key Features**: Product & variant CRUD, inventory management, POS terminal, customer/supplier management, purchase orders, returns, financial reports, audit log viewer.

### 3. Storefronts (`templates/`)

| Template | Aesthetic | Status |
|---|---|---|
| `electronics/` | Cyber-Tech, neon dark mode | Active |
| `fashion/` | Editorial luxury, minimalist typography | Active |
| `minimal/` | High-contrast, conversion-optimized | Active |
| `flagship/` | Premium full-feature, universal appeal | Active ⭐ |

---

## Shared Storefront Logic

All four templates consume the backend via a standardized integration layer located within each template's `src/` directory:

| File | Purpose |
|---|---|
| `api/client.js` | Unified Axios instance configured to `http://localhost:8000/api` |
| `api/orders.js` | Centralized order submission service (`POST /store/orders`) |
| `context/CartContext.jsx` | Persistent cart state with `localStorage` hydration |
| `hooks/useProducts.js` | Standardized product fetching, filtering, and caching |

---

## Backend Model Inventory

The backend currently implements **20 Eloquent models**:

`User`, `Role`, `Branch`, `Category`, `Product`, `ProductVariant`, `Inventory`, `StockMovement`, `Customer`, `Supplier`, `Purchase`, `PurchaseItem`, `Sale`, `SaleItem`, `SaleReturn`, `ReturnItem`, `Order`, `OrderItem`, `Expense`, `AuditLog`

---

## Data Flow

```
[Storefront / Admin] → HTTP Request → [Laravel API] → [MySQL Database]
                                            ↓
                              AuditLog records all mutations
                              StockMovement records all inventory changes
```
