# Project Constitution — Retail OS

## Mission

To provide a self-contained, high-fidelity retail ecosystem that empowers small to medium businesses with "Big Tech" features — POS, multi-storefront e-commerce, advanced inventory, and full financial reporting — without the overhead of fragmented SaaS tools.

---

## Core Values

1. **Visual Excellence**: Every interface (Admin or Storefront) must deliver a "WOW" first impression. Generic design is unacceptable.
2. **Modular Integrity**: Core business logic lives exclusively in the Laravel API. Frontends are purely presentational consumers.
3. **Data Sovereignty**: A single unified MySQL database serves as the immutable "Source of Truth" for all business operations.
4. **Performance First**: Ultra-lean React/Vite frontends, optimized Eloquent queries, and indexed database tables.
5. **Auditability**: Every stock change (`stock_movements`) and admin action (`audit_logs`) is permanently recorded.

---

## Architectural Pillars

| Pillar | Description |
|---|---|
| **Headless First** | Unified Laravel API serves 4+ decoupled React frontends with zero business logic duplication. |
| **Atomic Inventory** | Every sale, purchase, and return immediately updates `inventory` and writes to `stock_movements`. |
| **Template Ecosystem** | Four storefronts (Electronics, Fashion, Minimal, Flagship) share an API integration layer but maintain completely distinct visual identities. |
| **Role-Based Security** | Sanctum token auth with `admin`, `manager`, and `cashier` roles enforced at the route level. |
| **Scalable Design** | Standardized Tailwind 4 design tokens used across all storefront templates. |

---

## Technology Stack

| Layer | Technology |
|---|---|
| Backend API | Laravel 12, PHP 8.3+ |
| Database | MySQL 8+ |
| Auth | Laravel Sanctum |
| Admin Frontend | React 19 + Vite |
| Storefront Templates | React 19 + Vite (×4) |
| HTTP Client | Axios |
| State Management | React Context API |
