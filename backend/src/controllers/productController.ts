import { Request, Response, NextFunction } from 'express';
import { productService } from '../services/productService';

export const productController = {
  getProducts: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { collection, category, search } = req.query;
      const products = await productService.getAll({
        collection: collection as string,
        category: category as string,
        search: search as string,
      });
      return res.json({ success: true, count: products.length, data: products });
    } catch (error) {
      return next(error);
    }
  },

  getProductById: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const product = await productService.getById(req.params.id);
      if (!product) {
        return res.status(404).json({ success: false, message: 'Product not found' });
      }
      return res.json({ success: true, data: product });
    } catch (error) {
      return next(error);
    }
  },

  getProductBySlug: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const product = await productService.getBySlug(req.params.slug);
      if (!product) {
        return res.status(404).json({ success: false, message: 'Product not found' });
      }
      return res.json({ success: true, data: product });
    } catch (error) {
      return next(error);
    }
  },

  createProduct: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const product = await productService.create(req.body);
      return res.status(201).json({ success: true, data: product });
    } catch (error) {
      return next(error);
    }
  },

  updateProduct: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const product = await productService.update(req.params.id, req.body);
      if (!product) {
        return res.status(404).json({ success: false, message: 'Product not found' });
      }
      return res.json({ success: true, data: product });
    } catch (error) {
      return next(error);
    }
  },

  deleteProduct: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const success = await productService.delete(req.params.id);
      if (!success) {
        return res.status(404).json({ success: false, message: 'Product not found' });
      }
      return res.json({ success: true, message: 'Product deleted successfully' });
    } catch (error) {
      return next(error);
    }
  },

  clearAllProducts: async (req: Request, res: Response, next: NextFunction) => {
    try {
      await productService.clearAll();
      return res.json({ success: true, message: 'All products removed' });
    } catch (error) {
      return next(error);
    }
  },

  resetProducts: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const products = await productService.resetToDefaults();
      return res.json({ success: true, count: products.length, data: products });
    } catch (error) {
      return next(error);
    }
  },
};
