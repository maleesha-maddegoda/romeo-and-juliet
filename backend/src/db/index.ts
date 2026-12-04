import { Pool } from 'pg';
import bcrypt from 'bcryptjs';
import { config } from '../config';
import { PRODUCTS } from '../data/initialProducts';

let pool: Pool | null = null;
let databaseConnected = false;

export const isDatabaseEnabled = (): boolean => databaseConnected && pool !== null;

export const getPool = (): Pool => {
  if (!pool) {
    throw new Error('PostgreSQL pool is not initialized');
  }
  return pool;
};

const SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(32) NOT NULL DEFAULT 'customer' CHECK (role IN ('customer', 'admin')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS categories (
    id VARCHAR(64) PRIMARY KEY,
    collection VARCHAR(32) NOT NULL CHECK (collection IN ('romeo', 'juliet')),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL,
    display_order INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_category_collection_slug UNIQUE (collection, slug)
);

CREATE TABLE IF NOT EXISTS products (
    id VARCHAR(64) PRIMARY KEY,
    slug VARCHAR(255) NOT NULL UNIQUE,
    name VARCHAR(255) NOT NULL,
    subtitle VARCHAR(500),
    description TEXT,
    price DECIMAL(12, 2) NOT NULL,
    original_price DECIMAL(12, 2),
    collection VARCHAR(32) NOT NULL CHECK (collection IN ('romeo', 'juliet')),
    category VARCHAR(255) NOT NULL,
    image TEXT NOT NULL,
    model_image TEXT,
    gallery_images JSONB DEFAULT '[]'::jsonb,
    variants JSONB DEFAULT '[]'::jsonb,
    stock_status VARCHAR(32) NOT NULL DEFAULT 'in_stock' CHECK (stock_status IN ('in_stock', 'low_stock', 'out_of_stock')),
    rating DECIMAL(3, 2) DEFAULT 5.0,
    review_count INT DEFAULT 0,
    featured BOOLEAN DEFAULT FALSE,
    is_new_arrival BOOLEAN DEFAULT FALSE,
    is_best_seller BOOLEAN DEFAULT FALSE,
    tags JSONB DEFAULT '[]'::jsonb,
    specifications JSONB DEFAULT '{}'::jsonb,
    romantic_note TEXT,
    delivery_estimate VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE products ADD COLUMN IF NOT EXISTS variants JSONB DEFAULT '[]'::jsonb;

CREATE TABLE IF NOT EXISTS orders (
    id VARCHAR(64) PRIMARY KEY,
    order_number VARCHAR(64) NOT NULL UNIQUE,
    customer_name VARCHAR(255) NOT NULL,
    customer_phone VARCHAR(64) NOT NULL,
    customer_email VARCHAR(255) NOT NULL,
    customer_address TEXT NOT NULL,
    customer_city VARCHAR(128) NOT NULL,
    customer_postal_code VARCHAR(32),
    customer_notes TEXT,
    gift_wrap BOOLEAN DEFAULT FALSE,
    gift_message TEXT,
    subtotal DECIMAL(12, 2) NOT NULL,
    delivery_fee DECIMAL(12, 2) NOT NULL DEFAULT 0.00,
    discount DECIMAL(12, 2) NOT NULL DEFAULT 0.00,
    total DECIMAL(12, 2) NOT NULL,
    status VARCHAR(64) NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Gift Wrapping', 'Out for Delivery', 'Delivered', 'pending_confirmation', 'confirmed', 'dispatched')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS order_items (
    id VARCHAR(64) PRIMARY KEY,
    order_id VARCHAR(64) NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    product_id VARCHAR(64) REFERENCES products(id) ON DELETE SET NULL,
    product_name VARCHAR(255) NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    unit_price DECIMAL(12, 2) NOT NULL,
    selected_variants JSONB DEFAULT '{}'::jsonb,
    product_snapshot JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE order_items ADD COLUMN IF NOT EXISTS product_snapshot JSONB;

CREATE TABLE IF NOT EXISTS concierge_inquiries (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    subject VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    status VARCHAR(32) NOT NULL DEFAULT 'Unread' CHECK (status IN ('Unread', 'Resolved')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_products_collection ON products(collection);
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_orders_customer_email ON orders(customer_email);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_inquiries_status ON concierge_inquiries(status);
`;

export const seedDefaultProductsInDb = async (targetPool: Pool): Promise<void> => {
  for (const p of PRODUCTS) {
    await targetPool.query(
      `INSERT INTO products (
        id, slug, name, subtitle, description, price, original_price,
        collection, category, image, model_image, gallery_images, variants,
        stock_status, rating, review_count, featured, is_new_arrival,
        is_best_seller, tags, specifications, romantic_note, delivery_estimate, created_at
      ) VALUES (
        $1, $2, $3, $4, $5, $6, $7,
        $8, $9, $10, $11, $12::jsonb, $13::jsonb,
        $14, $15, $16, $17, $18,
        $19, $20::jsonb, $21::jsonb, $22, $23, $24
      ) ON CONFLICT (id) DO NOTHING`,
      [
        p.id,
        p.slug,
        p.name,
        p.subtitle,
        p.description,
        p.price,
        p.originalPrice ?? null,
        p.collection,
        p.category,
        p.image,
        p.modelImage ?? null,
        JSON.stringify(p.galleryImages || [p.image]),
        JSON.stringify(p.variants || []),
        p.stockStatus,
        p.rating,
        p.reviewCount,
        Boolean(p.featured),
        Boolean(p.isNewArrival),
        Boolean(p.isBestSeller),
        JSON.stringify(p.tags || []),
        JSON.stringify(p.specifications || {}),
        p.romanticNote ?? null,
        p.deliveryEstimate ?? null,
        p.createdAt || new Date().toISOString(),
      ]
    );
  }
};

const seedInitialData = async (targetPool: Pool): Promise<void> => {
  const userCountRes = await targetPool.query<{ count: string }>('SELECT COUNT(*) as count FROM users');
  if (parseInt(userCountRes.rows[0]?.count || '0', 10) === 0) {
    const adminHash = await bcrypt.hash('admin123', 10);
    const customerHash = await bcrypt.hash('customer123', 10);

    await targetPool.query(
      `INSERT INTO users (id, name, email, password_hash, role) VALUES
        ('usr_demo_admin', 'Avanthi De Silva', 'admin@romeoandjuliet.lk', $1, 'admin'),
        ('usr_demo_customer', 'Kasun Perera', 'customer@romeoandjuliet.lk', $2, 'customer')
       ON CONFLICT (email) DO NOTHING`,
      [adminHash, customerHash]
    );
  }

  const productCountRes = await targetPool.query<{ count: string }>('SELECT COUNT(*) as count FROM products');
  if (parseInt(productCountRes.rows[0]?.count || '0', 10) === 0) {
    await seedDefaultProductsInDb(targetPool);
  }
};

export const initDatabase = async (): Promise<void> => {
  if (!config.databaseUrl) {
    console.log(' [Database] DATABASE_URL not set -> running with in-memory fallback store');
    databaseConnected = false;
    return;
  }

  try {
    const useSsl =
      config.nodeEnv === 'production' ||
      config.databaseUrl.includes('neon.tech') ||
      config.databaseUrl.includes('supabase.co') ||
      config.databaseUrl.includes('render.com') ||
      config.databaseUrl.includes('sslmode=require');

    pool = new Pool({
      connectionString: config.databaseUrl,
      ssl: useSsl ? { rejectUnauthorized: false } : undefined,
      max: 10,
      idleTimeoutMillis: 30000,
    });

    await pool.query('SELECT 1');
    await pool.query(SCHEMA_SQL);
    await seedInitialData(pool);

    databaseConnected = true;
    console.log(' [Database] Connected to PostgreSQL and verified schema & seed data');
  } catch (error) {
    console.error(' [Database] PostgreSQL connection failed -> falling back to in-memory store:', error);
    databaseConnected = false;
    if (pool) {
      await pool.end().catch(() => undefined);
      pool = null;
    }
  }
};
