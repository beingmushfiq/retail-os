# API Specification

## Base URL: `http://localhost:8000/api`

## Authentication
Protected routes require a Bearer Token:
`Authorization: Bearer {token}`

## Storefront API (Public)
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/store/products` | Paginated product list with search/filter. |
| GET | `/api/store/categories` | List of categories with product counts. |
| POST | `/api/store/orders` | Submit a new customer order. |

## Management API (Protected)
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/dashboard/stats` | High-level metrics for main hub. |
| POST | `/api/products` | Create new product with variants. |
| GET | `/api/inventory` | Real-time stock levels per branch. |
| POST | `/api/sales` | Process POS checkout. |

## Response Format
Standard JSON responses with consistent error structures.
```json
{
  "success": true,
  "data": { ... },
  "message": "Protocol completed."
}
```
