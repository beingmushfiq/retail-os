# Architectural Specification

## Overview
Retail OS follows a **Headless E-commerce** architecture. The system is split into a robust PHP Backend (Laravel 12) and multiple specialized React store fronts.

## System Components
1. **Core API (Backend)**: 
   - Framework: Laravel 12
   - Database: MySQL
   - Authentication: Laravel Sanctum
   - Features: Multi-branch inventory, transactional safety, role-based access.

2. **Admin Dashboard (React)**:
   - Framework: React 19 + Vite
   - State: Context API
   - Features: Product CRUD, Inventory tracking, POS module, Reports.

3. **Storefronts (Templates)**:
   - **Electronics**: Dark-mode, tech-forward, neon aesthetics.
   - **Fashion**: Editorial-grade, minimalist luxury, high typography focus.
   - **Minimal**: High-contrast, performance-optimized conversion design.

## Shared Storefront Logic
Templates consume the same logic via:
- `api/client.js`: Unified Axios configuration.
- `context/CartContext.jsx`: Persistent cart state managed across page reloads.
- `hooks/useProducts.js`: Standardized product fetching and caching logic.
- `api/orders.js`: Centralized order submission service.
