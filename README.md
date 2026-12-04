<div align="center">

<img src="frontend/public/logo-icon.png" alt="Romeo & Juliet Emblem" width="84" />

# ROMEO & JULIET
### *The Luxury Romance & Gifting Atelier*

<p align="center">
  <strong>A production-ready, full-stack luxury e-commerce platform curated for couples.</strong><br />
  Featuring dedicated collections for him (<em>Romeo</em>) and for her (<em>Juliet</em>), full-screen glassmorphic auth, instant checkout, and an admin management atelier.
</p>

[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=000000)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?style=for-the-badge&logo=typescript&logoColor=FFFFFF)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=for-the-badge&logo=vite&logoColor=FFFFFF)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=for-the-badge&logo=tailwind-css&logoColor=FFFFFF)](https://tailwindcss.com/)
[![Express](https://img.shields.io/badge/Express-4.21-111111?style=for-the-badge&logo=express&logoColor=FFFFFF)](https://expressjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Cloud_Ready-4169E1?style=for-the-badge&logo=postgresql&logoColor=FFFFFF)](https://www.postgresql.org/)
[![JWT](https://img.shields.io/badge/Auth-JWT_%2B_Bcrypt-FF2E93?style=for-the-badge&logo=jsonwebtokens&logoColor=FFFFFF)](https://jwt.io/)

[Features](#-key-features) •
[Tech Stack](#-tech-stack) •
[Security](#-security-architecture) •
[Architecture](#-project-architecture) •
[Quick Start](#-quick-start) •
[Cloud Hosting](#-cloud-deployment-vercel--render--postgresql) •
[API Reference](#-api-reference) •
[Demo Accounts](#-demo-accounts)

</div>

---

## ✨ Key Features

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🌹 Dual Curated Collections</h3>
      <ul>
        <li><strong>For Your Romeo (8 Categories):</strong> Tailored menswear, sapphire chronographs, sterling silver cuffs, sandalwood grooming, Italian leather goods, footwear, and lifestyle tech.</li>
        <li><strong>For Your Juliet (8 Categories):</strong> Mulberry silk gowns, 18K rose gold jewelry, quilted lambskin handbags, botanical skincare, watches, stilettos, and preserved roses.</li>
        <li><strong>32 Bespoke Products:</strong> Two curated luxury items per category with custom product photography and variant selectors.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>🔐 Editorial Auth &amp; Role Routing</h3>
      <ul>
        <li><strong>Unified Widescreen Backdrop:</strong> Borderless candlelit couple &amp; atelier photography flowing seamlessly behind the frosted-glass auth card.</li>
        <li><strong>Role-Aware Redirects:</strong> Admins automatically land on <code>/admin</code>; customers are routed to the storefront with open-redirect protection.</li>
        <li><strong>Synchronized Light &amp; Dark Modes:</strong> Pre-paint theme initialization with smooth 320ms cross-fade transitions across all UI surfaces.</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>⚡ Instant Checkout &amp; Gift Experience</h3>
      <ul>
        <li><strong>Buy Now Modal &amp; Cart Drawer:</strong> Multi-step express checkout with size/variant selection and live bag counters.</li>
        <li><strong>Bespoke Gifting Options:</strong> Velvet box &amp; wax-seal gift wrapping with personalized romantic notes.</li>
        <li><strong>Concierge &amp; Wishlist:</strong> Real-time wishlist management and dedicated concierge inquiry submission.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>👑 Admin Management Atelier</h3>
      <ul>
        <li><strong>Executive KPI Overview:</strong> Real-time revenue, pending order counts, collection breakdown, and unread concierge inquiries.</li>
        <li><strong>Full Inventory CRUD:</strong> Create, edit, search, filter, delete, and reset catalog items across Romeo &amp; Juliet collections.</li>
        <li><strong>Fulfillment Workflow:</strong> Update order statuses (<code>Pending</code>, <code>Gift Wrapping</code>, <code>Out for Delivery</code>, <code>Delivered</code>) and manage inquiries.</li>
      </ul>
    </td>
  </tr>
</table>

---

## 🧩 Tech Stack

| Layer | Technologies | Deployment Target |
| :--- | :--- | :--- |
| **Frontend** | React 18, TypeScript, Vite 5, Tailwind CSS, Framer Motion, React Router v7, Lucide Icons | **Vercel** (`frontend/`) |
| **Backend** | Node.js, Express 4, TypeScript, `pg` Pool, `jsonwebtoken`, `bcryptjs`, `zod`, `helmet`, `express-rate-limit` | **Render** (`backend/`) |
| **Database** | PostgreSQL (ANSI SQL schema + automated startup schema/seed initialization + in-memory dev fallback) | **Neon / Supabase** (`database/`) |

```mermaid
flowchart LR
    Client["Vercel · React + Vite + Tailwind"] -->|HTTPS + Bearer JWT| API["Render · Express + TypeScript"]
    API -->|SSL Parameterized SQL| DB[("Neon / Supabase · PostgreSQL")]
```

---

## 🛡️ Security Architecture

Built with defense-in-depth across client routing, API validation, and database access:

* **JWT & Password Hardening**: `HS256` algorithm pinning on `jwt.sign` / `jwt.verify`, strict payload type validation, `bcryptjs` password hashing (`10` salt rounds), and fail-fast `JWT_SECRET` enforcement in production.
* **Role-Based Access Control**: Protected routes enforce `requireAuth` and `requireAdmin`, rejecting unauthenticated requests (`401`) and non-admin tokens (`403`).
* **Strict Schema Validation**: Every request body is validated via strict `zod` schemas (no `.passthrough()`), length limits, and image URL scheme checks blocking `javascript:` or non-image payloads.
* **HTTP & Traffic Protection**: `helmet` security headers, explicit `CLIENT_URL` CORS allowlisting, production error-stack masking, `express-rate-limit` on auth/orders/inquiries, and `sanitizeRedirectPath` against open redirects.
* **Zero Production Auth Bypass**: Offline demo fallback and plaintext demo credentials are gated strictly behind `import.meta.env.DEV` and stripped from production bundles.

---

## 🏛️ Project Architecture

```text
romeo-and-juliet/
├── frontend/                     # React 18 + Vite + Tailwind CSS Client
│   ├── public/
│   │   ├── images/               # Curated product, model & editorial photography
│   │   ├── Logo.jpg
│   │   └── logo-icon.png
│   ├── src/
│   │   ├── components/           # Navbar, BrandLogo, ProductCard, QuickOrderModal, MiniCartDrawer
│   │   ├── context/              # AuthContext, ProductContext, StoreDataContext, CartContext, ThemeContext
│   │   ├── data/                 # 32 default catalog products (products.ts)
│   │   ├── pages/                # AuthPage, HomePage, RomeoPage, JulietPage, ProductDetailPage, AdminPage
│   │   ├── services/api.ts       # Fetch API wrapper with Bearer JWT & error normalization
│   │   ├── utils/format.ts       # Currency formatting & sanitizeRedirectPath
│   │   └── App.tsx               # Route guards, role redirects & layout orchestration
│   ├── vercel.json               # SPA rewrite rules for Vercel
│   └── .env.example
│
├── backend/                      # Node.js + Express + TypeScript REST API
│   ├── src/
│   │   ├── config/index.ts       # Env config, CORS origins & production JWT checks
│   │   ├── controllers/          # Async controllers (auth, product, order, inquiry)
│   │   ├── db/index.ts           # PostgreSQL pool, auto DDL & initial seed loader
│   │   ├── middleware/           # JWT auth, Zod validation, centralized error handler
│   │   ├── routes/               # Rate-limited REST endpoints under /api
│   │   ├── services/             # Parameterized PostgreSQL + dev in-memory services
│   │   ├── app.ts                # Express app setup (Helmet, CORS, rate limiters)
│   │   └── server.ts             # Server entry point
│   └── .env.example
│
├── database/                     # Database Schemas & Seeds
│   ├── schema.sql                # Full DDL (users, categories, products, orders, order_items, inquiries)
│   ├── seeds/seed.sql            # Bcrypt-hashed demo users, categories & 32 products
│   └── README.md                 # ER diagrams & database documentation
│
├── render.yaml                   # Render Web Service deployment blueprint
└── package.json                  # Root monorepo workspace scripts
```

---

## 🚀 Quick Start

### 1. Prerequisites
* **Node.js** v18+ and **npm** v9+
* *(Optional)* **PostgreSQL** connection string (`DATABASE_URL`). If omitted locally, the backend runs smoothly using its built-in in-memory datastore.

### 2. Install Dependencies
```bash
npm run install:all
```

### 3. Configure Environment Variables
Create `.env` files from the examples:
```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

### 4. Run Locally
Start both servers in separate terminals:
```bash
# Terminal 1 — Backend API (http://localhost:5000)
npm run dev:backend

# Terminal 2 — Frontend Client (http://localhost:5173)
npm run dev:frontend
```
> Health Check: `http://localhost:5000/api/health`

### 5. Build for Production
```bash
npm run build
```

---

## ☁️ Cloud Deployment (Vercel + Render + PostgreSQL)

### 1. Database (Neon or Supabase)
1. Provision a free PostgreSQL database on [Neon](https://neon.tech/) or [Supabase](https://supabase.com/).
2. Copy the SSL connection string (`DATABASE_URL`). On first boot, the backend automatically initializes all tables and seeds demo accounts + all 32 products.

### 2. Backend API (Render)
Deploy directly using [render.yaml](render.yaml) or create a **Web Service** with:
* **Root Directory**: `backend`
* **Build Command**: `npm run render-build` *(runs `npm install --include=dev && npm run build`)*
* **Start Command**: `npm start`
* **Environment Variables**:

| Variable | Example Value | Required |
| :--- | :--- | :--- |
| `NODE_ENV` | `production` | Yes |
| `PORT` | `10000` | Yes |
| `JWT_SECRET` | `your-random-32-char-secret` | Yes (`>= 16` chars) |
| `DATABASE_URL` | `postgresql://...sslmode=require` | Recommended |
| `CLIENT_URL` | `https://your-app.vercel.app` | Yes |

### 3. Frontend (Vercel)
1. Import this repository on [Vercel](https://vercel.com/).
2. Set **Root Directory** to `frontend` *(Framework Preset: `Vite`)* — [frontend/vercel.json](frontend/vercel.json) is already configured for SPA client routing.
3. Add Environment Variable:
   * `VITE_API_URL` = `https://<your-render-service>.onrender.com/api`
4. Deploy and update `CLIENT_URL` in Render to match your live Vercel URL.

---

## 🔌 API Reference

All endpoints are served under `/api`:

| Group | Method &amp; Path | Auth | Description |
| :--- | :--- | :--- | :--- |
| **Health** | `GET /api/health` | Public | Service status &amp; active DB mode (`postgresql` / `in-memory`) |
| **Auth** | `POST /api/auth/login` | Public | Authenticate with email/password &amp; issue HS256 JWT |
| **Auth** | `POST /api/auth/register` | Public | Register a new customer account &amp; issue HS256 JWT |
| **Auth** | `GET /api/auth/me` | Bearer JWT | Fetch current authenticated user profile |
| **Products** | `GET /api/products` | Public | List products (`?collection=`, `?category=`, `?search=`) |
| **Products** | `GET /api/products/:id` | Public | Get product by ID |
| **Products** | `GET /api/products/slug/:slug` | Public | Get product by URL slug |
| **Products** | `POST /api/products` | Admin JWT | Create a new product |
| **Products** | `PUT /api/products/:id` | Admin JWT | Update an existing product |
| **Products** | `DELETE /api/products/:id` | Admin JWT | Delete a product |
| **Products** | `POST /api/products/reset` | Admin JWT | Restore default 32-item curated catalog |
| **Orders** | `POST /api/orders` | Public | Submit a new order request |
| **Orders** | `GET /api/orders` | Admin JWT | List all customer orders |
| **Orders** | `GET /api/orders/:id` | Admin JWT | Get single order details |
| **Orders** | `PATCH /api/orders/:id/status` | Admin JWT | Update order fulfillment status |
| **Inquiries** | `POST /api/inquiries` | Public | Submit a concierge inquiry |
| **Inquiries** | `GET /api/inquiries` | Admin JWT | List concierge inquiries |
| **Inquiries** | `PATCH /api/inquiries/:id/status` | Admin JWT | Toggle inquiry status (`Unread` / `Resolved`) |
| **Inquiries** | `DELETE /api/inquiries/:id` | Admin JWT | Delete an inquiry |

---

## 🔑 Demo Accounts

Use the following pre-seeded credentials on `/auth` for testing:

| Role | Email | Password | Default Landing Route | Access Privileges |
| :--- | :--- | :--- | :--- | :--- |
| **🛍️ Customer** | `customer@romeoandjuliet.lk` | `customer123` | `/` | Storefront, collections, wishlist, cart &amp; checkout |
| **👑 Administrator** | `admin@romeoandjuliet.lk` | `admin123` | `/admin` | Admin Management Atelier (products, orders &amp; inquiries) |

> 💡 *You can also register a brand-new customer account from the **Create Account** tab on `/auth`.*

---

<div align="center">

Crafted with 💖 for Lovers everywhere.  
*© 2026 Romeo &amp; Juliet Luxury Atelier. All rights reserved.*

</div>
