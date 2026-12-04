<div align="center">

# 🌹 ROMEO & JULIET
### *The Luxury Romance & Gifting Atelier*

<p align="center">
  <strong>An ultra-luxurious, full-stack romantic e-commerce web platform curated for lovers.</strong><br>
  Featuring dedicated collections for him (<em>Romeo</em>) and for her (<em>Juliet</em>), dark glassmorphic design, and instant checkout.
</p>

[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Express](https://img.shields.io/badge/Express-4.21-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Cloud_Ready-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![License](https://img.shields.io/badge/License-ISC-FF2E93?style=for-the-badge)](LICENSE)

[Explore Features](#-key-features) •
[Architecture](#-project-architecture) •
[Quick Start](#-quick-start) •
[Demo Accounts](#-demo-accounts) •
[API Reference](#-api-endpoints)

</div>

---

## ✨ Key Features

<table>
  <tr>
    <td width="50%">
      <h3>🌹 Dual Curated Collections</h3>
      <ul>
        <li><strong>For Your Romeo:</strong> Sartorial fashion, luxury watches, leather goods, grooming suites, and tech accessories.</li>
        <li><strong>For Your Juliet:</strong> Mulberry silk gowns, fine jewelry, quilted lambskin handbags, and preserved everlasting roses.</li>
      </ul>
    </td>
    <td width="50%">
      <h3>🔐 Glassmorphism Auth Gating</h3>
      <ul>
        <li>Dark moody aesthetic with floating romantic neon pink particles.</li>
        <li>Dual-column editorial story layout (<em>"Begin Your Beautiful Story"</em>).</li>
        <li>Full route-level protection, redirect memory, and token simulation.</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <h3>⚡ Instant Checkout &amp; Modals</h3>
      <ul>
        <li>One-click <strong>Buy Now</strong> modal with variant &amp; size selectors.</li>
        <li>Sliding mini-cart drawer with live item counters.</li>
        <li>Custom handwritten gift notes &amp; wax seal packaging options.</li>
      </ul>
    </td>
    <td width="50%">
      <h3>👑 Admin Management Suite</h3>
      <ul>
        <li>Live sales metrics &amp; store activity overview.</li>
        <li>Full CRUD product management across Romeo &amp; Juliet categories.</li>
        <li>Real-time order status tracking &amp; concierge inquiry inbox.</li>
      </ul>
    </td>
  </tr>
</table>

---

## 🏛 Project Architecture

The project is structured as a clean, separated fullstack monorepo:

```
project/
├── 🌐 frontend/                  # React 18 + TypeScript + Vite + Tailwind CSS
│   ├── src/
│   │   ├── components/        # Reusable UI (Navbar, BrandLogo, ProductCard, Modals)
│   │   ├── context/           # React Context (Auth, Cart, Products, StoreData, Theme)
│   │   ├── data/              # 32 Curated Products across 16 Categories (products.ts)
│   │   ├── pages/             # Pages (Home, Romeo, Juliet, ProductDetail, Auth, Admin)
│   │   ├── types.ts           # Central TypeScript types & interfaces
│   │   └── App.tsx            # Main application router with ProtectedRoute gating
│   ├── public/images/         # High-resolution product & editorial photography
│   └── vite.config.ts         # Vite bundler configuration
│
├── ⚙️ backend/                   # Node.js + Express + TypeScript REST API
│   ├── src/
│   │   ├── config/            # Environment & app configurations
│   │   ├── controllers/       # Async handlers for Auth, Products, Orders, Inquiries
│   │   ├── db/                # PostgreSQL connection pool, auto-schema & seed loader
│   │   ├── middleware/        # JWT authentication, Zod validation, Helmet & error handler
│   │   ├── routes/            # REST endpoints (/api/products, /api/auth, etc.)
│   │   ├── services/          # PostgreSQL + in-memory fallback service layer
│   │   └── server.ts          # Express server entry point
│   └── package.json           # Backend dependencies
│
├── 🗄️ database/                  # Relational Database Schemas & Seed Data
│   ├── schema.sql             # Full ANSI SQL DDL (Users, Categories, Products, Orders)
│   ├── seeds/
│   │   └── seed.sql          # Seed data for demo accounts and 32 luxury products
│   └── README.md             # ER diagrams and PostgreSQL / SQLite / MySQL setup
│
└── 📦 package.json               # Root monorepo script runner
```

---

## 🚀 Quick Start

### 1. Prerequisites
- **Node.js** v18+ 
- **npm** v9+

### 2. Installation
From the root directory, install dependencies:
```bash
# Install frontend dependencies
npm run install:frontend

# Install backend dependencies
npm run install:backend
```

### 3. Running Locally

#### Run Frontend (Client)
```bash
npm run dev:frontend
```
> 🌐 The application will start at: **http://localhost:5173**

#### Run Backend (API)
```bash
npm run dev:backend
```
> ⚙️ The API will start at: **http://localhost:5000**  
> 🏥 Health Check: `http://localhost:5000/api/health`

#### Build for Production
```bash
npm run build
```
*(Compiles both the frontend into `frontend/dist/` and backend into `backend/dist/`).*

---

## 🔑 Demo Accounts

For testing, use the following pre-configured credentials on the login screen:

| Role | Email | Password | Access Privileges |
| :--- | :--- | :--- | :--- |
| **🛍️ Demo Customer** | `customer@romeoandjuliet.lk` | `customer123` | Full shopping, wishlist, cart drawer & checkout |
| **👑 Store Administrator** | `admin@romeoandjuliet.lk` | `admin123` | Admin dashboard (`/admin`), product & order management |

> 💡 *You can also use the **Create Account** tab on the login screen to register any custom account.*

---

## 🔌 API Endpoints

The backend provides a structured RESTful API under the `/api` prefix:

### 🔐 Authentication (`/api/auth`)
- `POST /api/auth/login` — Authenticate user & return token
- `POST /api/auth/register` — Register a new customer account
- `GET  /api/auth/me` — Retrieve current authenticated user profile

### 🛍️ Products (`/api/products`)
- `GET    /api/products` — List all products (supports `?collection=`, `?category=`, `?search=`)
- `GET    /api/products/:id` — Get product by ID
- `GET    /api/products/slug/:slug` — Get product by URL slug
- `POST   /api/products` — Create product *(Admin)*
- `PUT    /api/products/:id` — Update product *(Admin)*
- `DELETE /api/products/:id` — Delete product *(Admin)*

### 📦 Orders (`/api/orders`)
- `GET   /api/orders` — List customer orders
- `POST  /api/orders` — Place a new luxury gift order
- `PATCH /api/orders/:id/status` — Update order delivery status *(Admin)*

### 💌 Inquiries (`/api/inquiries`)
- `GET   /api/inquiries` — List concierge customer inquiries
- `POST  /api/inquiries` — Submit concierge inquiry
- `PATCH /api/inquiries/:id/status` — Mark inquiry Unread / Resolved *(Admin)*

---

## 🗄️ Database & Cloud Deployment (Vercel + Render + PostgreSQL)

The platform is engineered for zero-friction cloud hosting:

| Layer | Recommended Platform | Tech Stack |
| :--- | :--- | :--- |
| **Frontend** | **Vercel** | React 18, TypeScript, Vite, Tailwind CSS (`frontend/`) |
| **Backend** | **Render** | Node.js, Express, TypeScript, JWT, Bcrypt, Zod, Helmet (`backend/`) |
| **Database** | **Neon / Supabase** | Managed PostgreSQL (`DATABASE_URL` auto-creates tables & seeds data on boot) |

### Deploying to Render (Backend) & Vercel (Frontend)
1. **PostgreSQL:** Create a free PostgreSQL database on [Neon](https://neon.tech/) or [Supabase](https://supabase.com/) and copy the `DATABASE_URL`.
2. **Backend (Render):** Create a **Web Service** (Root Directory: `backend`, Build: `npm run render-build`, Start: `npm start`) and set `DATABASE_URL`, `JWT_SECRET`, `NODE_ENV=production`, and `CLIENT_URL` (your Vercel URL).
3. **Frontend (Vercel):** Import the repo (Root Directory: `frontend`, Framework: `Vite`) and set `VITE_API_URL=https://<your-render-url>/api`.

### Manual SQL Setup (Optional)
The backend automatically initializes tables and seeds demo accounts & 32 products on startup when `DATABASE_URL` is configured. For manual setup:

```bash
# PostgreSQL Manual Setup
psql "$DATABASE_URL" -f database/schema.sql
psql "$DATABASE_URL" -f database/seeds/seed.sql
```

See [database/README.md](database/README.md) for full ER diagrams, indexes, and connection pooling instructions.

---

<div align="center">

Crafted with 💖 for Lovers everywhere.  
*© 2026 Romeo & Juliet Luxury Atelier. All rights reserved.*

</div>
