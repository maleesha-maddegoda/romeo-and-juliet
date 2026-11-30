import { Product } from '../models/types';
import { PRODUCTS } from '../data/initialProducts';

// In-memory product datastore (can be connected to SQLite/Postgres)
let products: Product[] = [...PRODUCTS];

export const productService = {
  getAll: (filters?: { collection?: string; category?: string; search?: string }) => {
    let result = [...products];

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

  getById: (id: string) => {
    return products.find((p) => p.id === id);
  },

  getBySlug: (slug: string) => {
    return products.find((p) => p.slug === slug);
  },

  create: (data: Omit<Product, 'id' | 'createdAt'> & { id?: string }) => {
    const newId = data.id || `PROD-${Date.now()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
    const slug = data.slug || data.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const newProduct: Product = {
      ...data,
      id: newId,
      slug,
      galleryImages: data.galleryImages && data.galleryImages.length > 0 ? data.galleryImages : [data.image],
      rating: data.rating || 5.0,
      reviewCount: data.reviewCount || 1,
      tags: data.tags || [data.collection, data.category],
      specifications: data.specifications || {},
      createdAt: new Date().toISOString(),
    };
    products.unshift(newProduct);
    return newProduct;
  },

  update: (id: string, updates: Partial<Product>) => {
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) return null;

    products[index] = { ...products[index], ...updates };
    return products[index];
  },

  delete: (id: string) => {
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) return false;
    products.splice(index, 1);
    return true;
  },

  clearAll: () => {
    products = [];
    return true;
  },
};
