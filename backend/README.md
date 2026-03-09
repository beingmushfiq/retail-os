# Retail OS Backend — Laravel 12 API

Unified backend engine for the Retail OS ecosystem. Handles inventory, transactions, and multi-template synchronization.

## 🛠️ Tech Stack
- **Framework**: Laravel 12
- **Database**: MySQL
- **Auth**: Laravel Sanctum (Token-based)
- **Features**: Soft deletes, API resources, Audit logging middleware.

## 🚀 Setup Instructions
1. **Prepare Environment**:
   ```bash
   cp .env.example .env
   # Configure DB_DATABASE, DB_USERNAME, DB_PASSWORD
   ```
2. **Install Dependencies**:
   ```bash
   composer install
   ```
3. **Database Initialization**:
   ```bash
   php artisan key:generate
   php artisan migrate:fresh --seed
   # Seed specialized storefront data:
   php artisan db:seed --class=StorefrontSeeder
   ```
4. **Run Server**:
   ```bash
   php artisan serve --port=8000
   ```

## 📡 API Overview
### Public Storefront (`/api/store/`)
- `GET /products`: List products for storefronts.
- `GET /categories`: Category tree with stock info.
- `POST /orders`: Checkout submission.

### Protected Admin (`/api/`)
- `GET /dashboard/stats`: KPI overview.
- `GET /inventory`: Real-time stock distribution.
- `POST /sales`: POS transaction engine.

## 📁 Key Directories
- `app/Http/Controllers/Api`: Core API logic.
- `database/migrations`: Relational schema definitions.
- `database/seeders`: Initial and demo data.
