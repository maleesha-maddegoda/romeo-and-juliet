# Database Architecture & Documentation

This directory contains the database schemas, seed datasets, and migration references for the **Romeo & Juliet Luxury E-Commerce** platform.

---

## Directory Layout

```
database/
├── schema.sql             # Full DDL schema (Tables, Foreign Keys, Constraints, Indexes)
├── seeds/
│   └── seed.sql          # Seed data (Demo users, Romeo & Juliet categories)
├── migrations/           # Incremental schema evolution scripts
└── README.md             # Architecture & integration documentation
```

---

## Entity Relationship Overview

```mermaid
erDiagram
    USERS {
        VARCHAR id PK
        VARCHAR name
        VARCHAR email UK
        VARCHAR password_hash
        VARCHAR role
        TIMESTAMP created_at
    }

    CATEGORIES {
        VARCHAR id PK
        VARCHAR collection
        VARCHAR name
        VARCHAR slug
        INT display_order
    }

    PRODUCTS {
        VARCHAR id PK
        VARCHAR slug UK
        VARCHAR name
        VARCHAR subtitle
        TEXT description
        DECIMAL price
        DECIMAL original_price
        VARCHAR collection
        VARCHAR category
        TEXT image
        TEXT model_image
        JSON gallery_images
        VARCHAR stock_status
        DECIMAL rating
        INT review_count
        BOOLEAN featured
        JSON tags
        JSON specifications
        TEXT romantic_note
        TIMESTAMP created_at
    }

    PRODUCT_VARIANTS {
        VARCHAR id PK
        VARCHAR product_id FK
        VARCHAR variant_name
        JSON options
    }

    ORDERS {
        VARCHAR id PK
        VARCHAR order_number UK
        VARCHAR customer_name
        VARCHAR customer_email
        VARCHAR customer_phone
        TEXT customer_address
        VARCHAR customer_city
        BOOLEAN gift_wrap
        TEXT gift_message
        DECIMAL subtotal
        DECIMAL total
        VARCHAR status
        TIMESTAMP created_at
    }

    ORDER_ITEMS {
        VARCHAR id PK
        VARCHAR order_id FK
        VARCHAR product_id FK
        VARCHAR product_name
        INT quantity
        DECIMAL unit_price
        JSON selected_variants
    }

    CONCIERGE_INQUIRIES {
        VARCHAR id PK
        VARCHAR name
        VARCHAR email
        VARCHAR subject
        TEXT message
        VARCHAR status
        TIMESTAMP created_at
    }

    PRODUCTS ||--o{ PRODUCT_VARIANTS : has
    ORDERS ||--|{ ORDER_ITEMS : contains
    PRODUCTS ||--o{ ORDER_ITEMS : references
```

---

## Quick Setup

### PostgreSQL
```bash
psql -U postgres -d romeo_juliet_db -f database/schema.sql
psql -U postgres -d romeo_juliet_db -f database/seeds/seed.sql
```

### SQLite
```bash
sqlite3 database/app.db < database/schema.sql
sqlite3 database/app.db < database/seeds/seed.sql
```

### MySQL
```bash
mysql -u root -p romeo_juliet_db < database/schema.sql
mysql -u root -p romeo_juliet_db < database/seeds/seed.sql
```
