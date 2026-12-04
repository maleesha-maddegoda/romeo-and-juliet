import { Router } from 'express';
import { z } from 'zod';
import { productController } from '../controllers/productController';
import { requireAuth, requireAdmin } from '../middleware/auth';
import { validateBody } from '../middleware/validate';

const router = Router();

const safeImageUrl = z
  .string()
  .trim()
  .min(1, 'Image URL is required')
  .max(3_000_000)
  .refine(
    (val) => /^(\/|https?:\/\/|data:image\/(png|jpeg|jpg|webp|gif);base64,)/i.test(val),
    'Image must be an http(s) URL, relative / path, or base64 raster image'
  );

const variantSchema = z.object({
  id: z.string().trim().min(1).max(64),
  name: z.string().trim().min(1).max(128),
  options: z.array(z.string().trim().min(1).max(128)).max(30),
});

const productSchema = z.object({
  id: z.string().trim().max(64).optional(),
  slug: z.string().trim().max(255).optional(),
  name: z.string().trim().min(1, 'Product name is required').max(255),
  subtitle: z.string().trim().max(500).optional().default(''),
  description: z.string().trim().max(5000).optional().default(''),
  price: z.coerce.number().nonnegative('Price must be 0 or greater').max(100_000_000),
  originalPrice: z.coerce.number().nonnegative().max(100_000_000).optional(),
  collection: z.enum(['romeo', 'juliet']),
  category: z.string().trim().min(1, 'Category is required').max(128),
  image: safeImageUrl,
  modelImage: safeImageUrl.optional(),
  galleryImages: z.array(safeImageUrl).max(12).optional(),
  variants: z.array(variantSchema).max(10).optional(),
  stockStatus: z.enum(['in_stock', 'low_stock', 'out_of_stock']).default('in_stock'),
  rating: z.coerce.number().min(0).max(5).optional(),
  reviewCount: z.coerce.number().int().nonnegative().max(1_000_000).optional(),
  featured: z.boolean().optional(),
  isNewArrival: z.boolean().optional(),
  isBestSeller: z.boolean().optional(),
  tags: z.array(z.string().trim().max(64)).max(20).optional(),
  specifications: z.record(z.string().max(128), z.string().max(500)).optional(),
  romanticNote: z.string().trim().max(1000).optional(),
  deliveryEstimate: z.string().trim().max(255).optional(),
  createdAt: z.string().max(64).optional(),
});

router.get('/', productController.getProducts);
router.get('/slug/:slug', productController.getProductBySlug);
router.get('/:id', productController.getProductById);

router.post('/', requireAuth, requireAdmin, validateBody(productSchema), productController.createProduct);
router.post('/reset', requireAuth, requireAdmin, productController.resetProducts);
router.put('/:id', requireAuth, requireAdmin, validateBody(productSchema.partial()), productController.updateProduct);
router.delete('/:id', requireAuth, requireAdmin, productController.deleteProduct);
router.delete('/', requireAuth, requireAdmin, productController.clearAllProducts);

export default router;
