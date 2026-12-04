import { Router } from 'express';
import { z } from 'zod';
import { productController } from '../controllers/productController';
import { requireAuth, requireAdmin } from '../middleware/auth';
import { validateBody } from '../middleware/validate';

const router = Router();

const productSchema = z
  .object({
    id: z.string().optional(),
    slug: z.string().optional(),
    name: z.string().trim().min(1, 'Product name is required'),
    subtitle: z.string().optional().default(''),
    description: z.string().optional().default(''),
    price: z.coerce.number().nonnegative('Price must be 0 or greater'),
    originalPrice: z.coerce.number().nonnegative().optional(),
    collection: z.enum(['romeo', 'juliet']),
    category: z.string().trim().min(1, 'Category is required'),
    image: z.string().trim().min(1, 'Primary image is required'),
    modelImage: z.string().optional(),
    galleryImages: z.array(z.string()).optional(),
    variants: z.array(z.any()).optional(),
    stockStatus: z.enum(['in_stock', 'low_stock', 'out_of_stock']).default('in_stock'),
    rating: z.coerce.number().min(0).max(5).optional(),
    reviewCount: z.coerce.number().int().nonnegative().optional(),
    featured: z.boolean().optional(),
    isNewArrival: z.boolean().optional(),
    isBestSeller: z.boolean().optional(),
    tags: z.array(z.string()).optional(),
    specifications: z.record(z.string(), z.string()).optional(),
    romanticNote: z.string().optional(),
    deliveryEstimate: z.string().optional(),
  })
  .passthrough();

router.get('/', productController.getProducts);
router.get('/slug/:slug', productController.getProductBySlug);
router.get('/:id', productController.getProductById);

router.post('/', requireAuth, requireAdmin, validateBody(productSchema), productController.createProduct);
router.post('/reset', requireAuth, requireAdmin, productController.resetProducts);
router.put('/:id', requireAuth, requireAdmin, validateBody(productSchema.partial()), productController.updateProduct);
router.delete('/:id', requireAuth, requireAdmin, productController.deleteProduct);
router.delete('/', requireAuth, requireAdmin, productController.clearAllProducts);

export default router;
