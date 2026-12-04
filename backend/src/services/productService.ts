import { CollectionType, Product, ProductVariant } from '../models/types';
import { PRODUCTS } from '../data/initialProducts';
import { getPool, isDatabaseEnabled, seedDefaultProductsInDb } from '../db';

// In-memory product datastore fallback when DATABASE_URL is omitted
let memoryProducts: Product[] = [...PRODUCTS];

interface ProductRow {
  id: string;
  slug: string;
  name: string;
  subtitle: string | null;
  description: string | null;
  price: string | number;
  original_price: string | number | null;
  collection: CollectionType;
  category: string;
  image: string;
  model_image: string | null;
  gallery_images: string[] | null;
  variants: ProductVariant[] | null;
  stock_status: 'in_stock' | 'low_stock' | 'out_of_stock';
  rating: string | number;
  review_count: number;
  featured: boolean;
  is_new_arrival: boolean;
  is_best_seller: boolean;
  tags: string[] | null;
  specifications: Record<string, string> | null;
  romantic_note: string | null;
  delivery_estimate: string | null;
  created_at: Date | string;
}

const mapRowToProduct = (row: ProductRow): Product => ({
  id: row.id,
  slug: row.slug,
  name: row.name,
  subtitle: row.subtitle || '',
  description: row.description || '',
  price: Number(row.price),
  originalPrice: row.original_price !== null ? Number(row.original_price) : undefined,
  collection: row.collection,
  category: row.category,
  image: row.image,
  modelImage: row.model_image || undefined,
  galleryImages: Array.isArray(row.gallery_images) ? row.gallery_images : [row.image],
  variants: Array.isArray(row.variants) ? row.variants : undefined,
  stockStatus: row.stock_status,
  rating: Number(row.rating),
  reviewCount: Number(row.review_count),
  featured: Boolean(row.featured),
  isNewArrival: Boolean(row.is_new_arrival),
  isBestSeller: Boolean(row.is_best_seller),
  tags: Array.isArray(row.tags) ? row.tags : [],
  specifications: row.specifications && typeof row.specifications === 'object' ? row.specifications : {},
  romanticNote: row.romantic_note || undefined,
  deliveryEstimate: row.delivery_estimate || undefined,
  createdAt: new Date(row.created_at).toISOString(),
});

export const productService = {
  getAll: async (filters?: { collection?: string; category?: string; search?: string }): Promise<Product[]> => {
    if (isDatabaseEnabled()) {
      const pool = getPool();
      const conditions: string[] = [];
      const params: unknown[] = [];

      if (filters?.collection && filters.collection !== 'all') {
        params.push(filters.collection);
        conditions.push(`collection = $${params.length}`);
      }
      if (filters?.category && filters.category !== 'All') {
        params.push(filters.category);
        conditions.push(`category = $${params.length}`);
      }
      if (filters?.search) {
        params.push(`%${filters.search.toLowerCase()}%`);
        conditions.push(
          `(LOWER(name) LIKE $${params.length} OR LOWER(description) LIKE $${params.length} OR LOWER(tags::text) LIKE $${params.length})`
        );
      }

      const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
      const res = await pool.query<ProductRow>(`SELECT * FROM products ${whereClause} ORDER BY created_at DESC`, params);
      return res.rows.map(mapRowToProduct);
    }

    let result = [...memoryProducts];
    if (filters?.collection && filters.collection !== 'all') {
      result = result.filter((p) => p.collection === filters.collection);
    }
    if (filters?.category && filters.category !== 'All') {
      result = result.filter((p) => p.category === filters.category);
    }
    if (filters?.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    return result;
  },

  getById: async (id: string): Promise<Product | undefined> => {
    if (isDatabaseEnabled()) {
      const res = await getPool().query<ProductRow>('SELECT * FROM products WHERE id = $1 LIMIT 1', [id]);
      return res.rows[0] ? mapRowToProduct(res.rows[0]) : undefined;
    }
    return memoryProducts.find((p) => p.id === id);
  },

  getBySlug: async (slug: string): Promise<Product | undefined> => {
    if (isDatabaseEnabled()) {
      const res = await getPool().query<ProductRow>('SELECT * FROM products WHERE slug = $1 LIMIT 1', [slug]);
      return res.rows[0] ? mapRowToProduct(res.rows[0]) : undefined;
    }
    return memoryProducts.find((p) => p.slug === slug);
  },

  create: async (data: Omit<Product, 'id' | 'createdAt'> & { id?: string }): Promise<Product> => {
    const newId = data.id || `PROD-${Date.now()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
    const baseSlug =
      data.slug ||
      data.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
    const slug = `${baseSlug}-${Date.now().toString(36).slice(-4)}`;

    const newProduct: Product = {
      ...data,
      id: newId,
      slug,
      galleryImages: data.galleryImages && data.galleryImages.length > 0 ? data.galleryImages : [data.image],
      rating: data.rating || 5.0,
      reviewCount: data.reviewCount || 1,
      tags: data.tags || [data.collection, data.category],
      specifications: data.specifications || { Material: 'Luxury Fine Craftsmanship', Origin: 'Curated Import' },
      createdAt: new Date().toISOString(),
    };

    if (isDatabaseEnabled()) {
      const res = await getPool().query<ProductRow>(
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
        ) RETURNING *`,
        [
          newProduct.id,
          newProduct.slug,
          newProduct.name,
          newProduct.subtitle,
          newProduct.description,
          newProduct.price,
          newProduct.originalPrice ?? null,
          newProduct.collection,
          newProduct.category,
          newProduct.image,
          newProduct.modelImage ?? null,
          JSON.stringify(newProduct.galleryImages),
          JSON.stringify(newProduct.variants || []),
          newProduct.stockStatus,
          newProduct.rating,
          newProduct.reviewCount,
          Boolean(newProduct.featured),
          Boolean(newProduct.isNewArrival),
          Boolean(newProduct.isBestSeller),
          JSON.stringify(newProduct.tags),
          JSON.stringify(newProduct.specifications),
          newProduct.romanticNote ?? null,
          newProduct.deliveryEstimate ?? null,
          newProduct.createdAt,
        ]
      );
      return mapRowToProduct(res.rows[0]);
    }

    memoryProducts = [newProduct, ...memoryProducts];
    return newProduct;
  },

  update: async (id: string, updates: Partial<Product>): Promise<Product | null> => {
    if (isDatabaseEnabled()) {
      const existing = await productService.getById(id);
      if (!existing) return null;

      const merged: Product = {
        ...existing,
        ...updates,
        slug:
          updates.name && !updates.slug
            ? updates.name
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/(^-|-$)/g, '')
            : updates.slug || existing.slug,
      };

      const res = await getPool().query<ProductRow>(
        `UPDATE products SET
          slug = $2, name = $3, subtitle = $4, description = $5,
          price = $6, original_price = $7, collection = $8, category = $9,
          image = $10, model_image = $11, gallery_images = $12::jsonb, variants = $13::jsonb,
          stock_status = $14, rating = $15, review_count = $16, featured = $17,
          is_new_arrival = $18, is_best_seller = $19, tags = $20::jsonb,
          specifications = $21::jsonb, romantic_note = $22, delivery_estimate = $23,
          updated_at = CURRENT_TIMESTAMP
        WHERE id = $1
        RETURNING *`,
        [
          id,
          merged.slug,
          merged.name,
          merged.subtitle,
          merged.description,
          merged.price,
          merged.originalPrice ?? null,
          merged.collection,
          merged.category,
          merged.image,
          merged.modelImage ?? null,
          JSON.stringify(merged.galleryImages || [merged.image]),
          JSON.stringify(merged.variants || []),
          merged.stockStatus,
          merged.rating,
          merged.reviewCount,
          Boolean(merged.featured),
          Boolean(merged.isNewArrival),
          Boolean(merged.isBestSeller),
          JSON.stringify(merged.tags || []),
          JSON.stringify(merged.specifications || {}),
          merged.romanticNote ?? null,
          merged.deliveryEstimate ?? null,
        ]
      );
      return res.rows[0] ? mapRowToProduct(res.rows[0]) : null;
    }

    const index = memoryProducts.findIndex((p) => p.id === id);
    if (index === -1) return null;

    const updated = { ...memoryProducts[index], ...updates };
    if (updates.name && !updates.slug) {
      updated.slug = updates.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    }
    memoryProducts[index] = updated;
    return updated;
  },

  delete: async (id: string): Promise<boolean> => {
    if (isDatabaseEnabled()) {
      const res = await getPool().query('DELETE FROM products WHERE id = $1', [id]);
      return (res.rowCount || 0) > 0;
    }
    const prevLength = memoryProducts.length;
    memoryProducts = memoryProducts.filter((p) => p.id !== id);
    return memoryProducts.length < prevLength;
  },

  clearAll: async (): Promise<void> => {
    if (isDatabaseEnabled()) {
      await getPool().query('DELETE FROM products');
      return;
    }
    memoryProducts = [];
  },

  resetToDefaults: async (): Promise<Product[]> => {
    if (isDatabaseEnabled()) {
      const pool = getPool();
      await pool.query('DELETE FROM products');
      await seedDefaultProductsInDb(pool);
      return productService.getAll();
    }
    memoryProducts = [...PRODUCTS];
    return memoryProducts;
  },
};
