# API Specification

## Base URL
`http://localhost:8000/api`

## Authentication
Protected routes require a Bearer token obtained from `/api/auth/login`:
```
Authorization: Bearer {token}
```

---

## Public Routes (No Auth Required)

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/auth/login` | Authenticate staff, returns Sanctum token. |
| `GET` | `/store/products` | Paginated product list with search & filter. |
| `GET` | `/store/products/{id}` | Single product detail with variants. |
| `GET` | `/store/categories` | All categories with product counts. |
| `POST` | `/store/orders` | Place a new customer e-commerce order. |

---

## Protected Routes (`auth:sanctum` required)

### Authentication
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/auth/logout` | Revoke current token. |
| `GET` | `/auth/me` | Get authenticated user profile. |

### Branches & Users *(admin role only)*
| Method | Endpoint | Description |
|---|---|---|
| `GET/POST` | `/branches` | List or create branches. |
| `GET/PUT` | `/branches/{id}` | View or update a branch. |
| `GET/POST` | `/users` | List or create staff users. |
| `GET/PUT` | `/users/{id}` | View or update a user. |
| `GET` | `/roles` | List all available roles. |

### Categories
| Method | Endpoint | Description |
|---|---|---|
| `GET/POST` | `/categories` | List or create categories. |
| `GET/PUT/DELETE` | `/categories/{id}` | Manage a single category. |

### Products & Variants
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/products/barcode` | Find product by barcode scan. |
| `GET/POST` | `/products` | List or create products. |
| `GET/PUT/DELETE` | `/products/{id}` | Manage a single product. |
| `POST` | `/products/{id}/variants` | Add a variant to a product. |
| `PUT` | `/products/{id}/variants/{vid}` | Update a product variant. |
| `DELETE` | `/products/{id}/variants/{vid}` | Delete a product variant. |

### Inventory
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/inventory` | Real-time stock levels per product/branch. |
| `GET` | `/inventory/movements` | Paginated stock movement history log. |
| `POST` | `/inventory/adjust` | Manual stock adjustment (add/remove). |

### Customers & Suppliers
| Method | Endpoint | Description |
|---|---|---|
| `GET/POST` | `/customers` | List or create customers. |
| `GET/PUT/DELETE` | `/customers/{id}` | Manage a customer. |
| `GET/POST` | `/suppliers` | List or create suppliers. |
| `GET/PUT/DELETE` | `/suppliers/{id}` | Manage a supplier. |

### Purchases (Procurement)
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/purchases` | List all purchase orders. |
| `POST` | `/purchases` | Create a new purchase order. |
| `GET` | `/purchases/{id}` | View purchase order details. |

### POS Sales
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/sales` | List all POS transactions. |
| `POST` | `/sales` | Process a new POS checkout. |
| `GET` | `/sales/{id}` | View a sale's details. |
| `GET` | `/sales/{id}/invoice` | Get printable invoice data. |

### Returns
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/returns` | List all return records. |
| `POST` | `/returns` | Process a new return/refund. |
| `GET` | `/returns/{id}` | View return details. |

### Orders (Admin Management)
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/orders` | List all e-commerce orders. |
| `GET` | `/orders/{id}` | View a single order. |
| `PATCH` | `/orders/{id}/status` | Update order status (e.g., `processing` → `shipped`). |

### Expenses
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/expenses` | List all expense records. |
| `POST` | `/expenses` | Log a new expense. |
| `DELETE` | `/expenses/{id}` | Delete an expense. |

### Reports
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/reports/sales` | Sales summary by date range. |
| `GET` | `/reports/product-sales` | Top-selling products. |
| `GET` | `/reports/inventory` | Current stock valuation report. |
| `GET` | `/reports/purchases` | Purchase spend summary. |
| `GET` | `/reports/profit` | Gross profit & margin report. |

### Audit Logs *(admin role only)*
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/audit-logs` | Paginated admin action history. |

---

## Standard Response Envelope
```json
{
  "success": true,
  "data": { ... },
  "message": "Protocol completed."
}
```

Error responses use `"success": false` with an `"error"` or `"errors"` key for validation failures.
