import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import { orderController } from '../controllers/orderController';
import { requireAuth, requireAdmin } from '../middleware/auth';
import { validateBody } from '../middleware/validate';

const router = Router();

const orderCreateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many order submissions. Please try again shortly.' },
});

const orderItemSchema = z.object({
  product: z.object({
    id: z.string().trim().min(1).max(64),
    slug: z.string().trim().max(255).optional().default(''),
    name: z.string().trim().min(1).max(255),
    price: z.coerce.number().nonnegative().max(100_000_000),
    collection: z.enum(['romeo', 'juliet']).optional().default('romeo'),
    category: z.string().trim().max(128).optional().default('Gifts & Special Collections'),
    image: z.string().trim().max(3_000_000).optional().default('/logo-icon.png'),
  }),
  quantity: z.coerce.number().int().min(1).max(99),
  selectedVariants: z.record(z.string().max(128), z.string().max(128)).optional().default({}),
});

const orderCreateSchema = z.object({
  id: z.string().trim().max(64).optional(),
  orderNumber: z.string().trim().max(64).optional(),
  items: z.array(orderItemSchema).min(1, 'Order must contain at least one item').max(50),
  customer: z.object({
    fullName: z.string().trim().min(1, 'Full name is required').max(255),
    phone: z.string().trim().min(6, 'Valid phone number is required').max(64),
    email: z.string().trim().email('Valid email is required').max(255),
    address: z.string().trim().min(1, 'Delivery address is required').max(1000),
    city: z.string().trim().min(1, 'City is required').max(128),
    postalCode: z.string().trim().max(32).optional(),
    notes: z.string().trim().max(1000).optional(),
    giftWrap: z.boolean().optional(),
    giftMessage: z.string().trim().max(1000).optional(),
  }),
  subtotal: z.coerce.number().nonnegative().max(100_000_000),
  deliveryFee: z.coerce.number().nonnegative().max(1_000_000).default(0),
  discount: z.coerce.number().nonnegative().max(100_000_000).default(0),
  total: z.coerce.number().nonnegative().max(100_000_000),
  status: z
    .enum(['Pending', 'Gift Wrapping', 'Out for Delivery', 'Delivered', 'pending_confirmation', 'confirmed', 'dispatched'])
    .optional(),
});

const orderStatusSchema = z.object({
  status: z.enum(['Pending', 'Gift Wrapping', 'Out for Delivery', 'Delivered', 'pending_confirmation', 'confirmed', 'dispatched']),
});

router.post('/', orderCreateLimiter, validateBody(orderCreateSchema), orderController.createOrder);
router.get('/', requireAuth, requireAdmin, orderController.getOrders);
router.get('/:id', requireAuth, requireAdmin, orderController.getOrderById);
router.patch('/:id/status', requireAuth, requireAdmin, validateBody(orderStatusSchema), orderController.updateOrderStatus);

export default router;
