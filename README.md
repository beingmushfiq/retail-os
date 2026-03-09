# Retail OS — Blast OS V1 🚀

A production-grade, self-organizing retail ecosystem combining a high-performance POS, advanced inventory management, and **four** multi-template e-commerce storefronts — all powered by a single headless Laravel API.

---

## 🏗️ System Architecture

Retail OS follows a **Headless E-commerce** model:

- **Backend**: Laravel 12 API — the unified "Source of Truth" for all products, inventory, sales, and orders.
- **Admin & POS**: A high-fidelity React 19 dashboard for staff business operations.
- **Storefronts**: Four specialized React/Vite templates sharing a common API integration layer.

---

## 📁 Project Structure

```text
d:\Blast OS\
├── backend/              # Laravel 12 PHP API (Source of Truth)
├── admin/                # React 19 Admin Dashboard + POS
├── templates/            # E-commerce Storefronts
│   ├── electronics/      # Cyber-Tech / Neon Dark Aesthetic
│   ├── fashion/          # Editorial Luxury / Minimalist
│   ├── minimal/          # High-Contrast Conversion-Optimized
│   └── flagship/         # Premium Full-Feature Storefront ⭐
└── project_memory/       # Deep Technical Documentation
```

---

## 🚀 Quick Start

### 1. Backend Setup
```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate:fresh --seed
php artisan serve --port=8000
```

### 2. Admin Dashboard
```bash
cd admin
npm install
npm run dev
```

### 3. Storefront Templates
For any template (`electronics`, `fashion`, `minimal`, or `flagship`):
```bash
cd templates/<name>
npm install
npm run dev
```

> **Note**: All templates connect to `http://localhost:8000/api` by default. Update `src/api/client.js` to point to your deployed API.

---

## 📘 Documentation

Detailed technical references are in `project_memory/`:

| Document | Description |
|---|---|
| [architecture.md](project_memory/architecture.md) | System components, shared logic layer |
| [database_schema.md](project_memory/database_schema.md) | All tables, relationships, and migrations |
| [api_specification.md](project_memory/api_specification.md) | Full public & protected API endpoint reference |
| [project_constitution.md](project_memory/project_constitution.md) | Mission, values, and architectural pillars |

---

**Built with BLAST OS — Autonomous Engineering Protocol**
