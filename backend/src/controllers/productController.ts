import { Request, Response } from 'express';
import { productService } from '../services/productService';

export const productController = {
  getProducts: (req: Request, res: Response) => {
    const { collection, category, search } = req.query;
    const products = productService.getAll({
      collection: collection as string,
      category: category as string,
      search: search as string,
    });
    res.json({ success: true, count: products.length, data: products });
  },

  getProductById: (req: Request, res: Response) => {
    const product = productService.getById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.json({ success: true, data: product });
  },

  getProductBySlug: (req: Request, res: Response) => {
    const product = productService.getBySlug(req.params.slug);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.json({ success: true, data: product });
  },

  createProduct: (req: Request, res: Response) => {
    const product = productService.create(req.body);
    res.status(201).json({ success: true, data: product });
  },

  updateProduct: (req: Request, res: Response) => {
    const product = productService.update(req.params.id, req.body);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.json({ success: true, data: product });
  },

  deleteProduct: (req: Request, res: Response) => {
    const success = productService.delete(req.params.id);
    if (!success) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.json({ success: true, message: 'Product deleted successfully' });
  },

  clearAllProducts: (req: Request, res: Response) => {
    productService.clearAll();
    res.json({ success: true, message: 'All products removed' });
  },
};
