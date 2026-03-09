# Retail OS V1 🚀

Retail OS is a production-grade, self-organizing retail ecosystem that combines a high-performance POS, advanced inventory management, and multi-template e-commerce storefronts into a single, headless architecture.

## 🏗️ System Architecture
Retail OS follows a **Headless E-commerce** model:
- **Backend**: Laravel 12 API serving as the unified "Source of Truth".
- **Admin & POS**: A high-fidelity React 19 dashboard for business operations.
- **Storefronts**: specialized React templates (Electronics, Fashion, Minimal) sharing a unified logic layer.

## 📁 Project Structure
```text
d:\Blast OS\
├── backend/            # Laravel 12 PHP API
├── admin/              # React Admin Dashboard + POS
├── templates/          # E-commerce Storefronts
│   ├── electronics/    # Cyber-Tech Aesthetic
│   ├── fashion/        # Editorial Luxury
│   └── minimal/        # High-Contrast Conversion
└── project_memory/     # Deep Technical Documentation
```

## 🚀 Quick Start

### 1. Backend Setup
```bash
cd backend
composer install
php artisan migrate:fresh --seed
php artisan db:seed --class=StorefrontSeeder
php artisan serve --port=8000
```

### 2. Frontend Setup (Admin/Templates)
For any frontend directory (`admin`, `templates/electronics`, etc.):
```bash
cd [directory]
npm install
npm run dev
```

## 📘 Documentation
Detailed technical guides are available in the `project_memory/` directory:
- [Architecture Overview](project_memory/architecture.md)
- [Database Schema](project_memory/database_schema.md)
- [API Specification](project_memory/api_specification.md)
- [Project Constitution](project_memory/project_constitution.md)

---
**Build with BLAST OS — Autonomous Engineering Protocol**
