import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product } from '../types';
import { PRODUCTS as DEFAULT_PRODUCTS } from '../data/products';
import { apiRequest } from '../services/api';

interface ProductContextType {
  products: Product[];
  addProduct: (productData: Omit<Product, 'id' | 'createdAt'> | Product) => Product;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  resetProductsToDefault: () => void;
  getProductBySlug: (slug: string) => Product | undefined;
  getProductById: (id: string) => Product | undefined;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

const PRODUCTS_STORAGE_KEY = 'rj_products_store_v9';

export const ProductProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem(PRODUCTS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // fallback
    }
    return DEFAULT_PRODUCTS;
  });

  const persistProducts = (updated: Product[]) => {
    setProducts(updated);
    try {
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  // Sync catalog from backend API when available
  useEffect(() => {
    apiRequest<Product[]>('/products')
      .then((remoteProducts) => {
        if (Array.isArray(remoteProducts) && remoteProducts.length > 0) {
          persistProducts(remoteProducts);
        }
      })
      .catch(() => {
        // Keep local catalog cache when API is unreachable
      });
  }, []);

  const addProduct = (productData: Omit<Product, 'id' | 'createdAt'> | Product): Product => {
    const newId =
      'id' in productData && productData.id
        ? productData.id
        : `PROD-${Date.now()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
    const slug =
      productData.slug ||
      productData.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
    const newProduct: Product = {
      ...(productData as Product),
      id: newId,
      slug,
      galleryImages:
        productData.galleryImages && productData.galleryImages.length > 0
          ? productData.galleryImages
          : [productData.image],
      rating: productData.rating || 5.0,
      reviewCount: productData.reviewCount || 1,
      tags: productData.tags || [productData.collection, productData.category],
      specifications: productData.specifications || {
        Material: 'Luxury Fine Craftsmanship',
        Origin: 'Curated Import',
      },
      createdAt:
        'createdAt' in productData && productData.createdAt
          ? productData.createdAt
          : new Date().toISOString(),
    };

    const next = [newProduct, ...products];
    persistProducts(next);

    apiRequest<Product>('/products', {
      method: 'POST',
      body: JSON.stringify(newProduct),
    })
      .then((created) => {
        setProducts((curr) => {
          const synced = curr.map((p) => (p.id === newProduct.id ? created : p));
          try {
            localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(synced));
          } catch {
            // ignore
          }
          return synced;
        });
      })
      .catch(() => {
        // Keep optimistic local entry if backend is offline
      });

    return newProduct;
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    const next = products.map((p) => {
      if (p.id === id) {
        const updated = { ...p, ...updates };
        if (updates.name && !updates.slug) {
          updated.slug = updates.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        }
        return updated;
      }
      return p;
    });
    persistProducts(next);

    apiRequest<Product>(`/products/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    }).catch(() => {
      // Keep optimistic update
    });
  };

  const deleteProduct = (id: string) => {
    const next = products.filter((p) => p.id !== id);
    persistProducts(next);

    apiRequest(`/products/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    }).catch(() => {
      // Keep optimistic update
    });
  };

  const resetProductsToDefault = () => {
    persistProducts(DEFAULT_PRODUCTS);

    apiRequest<Product[]>('/products/reset', {
      method: 'POST',
    })
      .then((remoteProducts) => {
        if (Array.isArray(remoteProducts) && remoteProducts.length > 0) {
          persistProducts(remoteProducts);
        }
      })
      .catch(() => {
        // Keep local reset
      });
  };

  const getProductBySlug = (slug: string): Product | undefined => {
    return products.find((p) => p.slug === slug);
  };

  const getProductById = (id: string): Product | undefined => {
    return products.find((p) => p.id === id);
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        resetProductsToDefault,
        getProductBySlug,
        getProductById,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = (): ProductContextType => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};
