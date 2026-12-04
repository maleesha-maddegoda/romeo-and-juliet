import { Router } from 'express';
import { z } from 'zod';
import { orderController } from '../controllers/orderController';
import { requireAuth, requireAdmin } from '../middleware/auth';
import { validateBody } from '../middleware/validate';

const router = Router();

const orderCreateSchema = z
  .object({
    id: z.string().optional(),
    orderNumber: z.string().optional(),
    items: z.array(z.any()).min(1, 'Order must contain at least one item'),
    customer: z.object({
      fullName: z.string().trim().min(1, 'Full name is required'),
      phone: z.string().trim().min(6, 'Valid phone number is required'),
      email: z.string().trim().email('Valid email is required'),
      address: z.string().trim().min(1, 'Delivery address is required'),
      city: z.string().trim().min(1, 'City is required'),
      postalCode: z.string().optional(),
      notes: z.string().optional(),
      giftWrap: z.boolean().optional(),
      giftMessage: z.string().optional(),
    }),
    subtotal: z.coerce.number().nonnegative(),
    deliveryFee: z.coerce.number().nonnegative().default(0),
    discount: z.coerce.number().nonnegative().default(0),
    total: z.coerce.number().nonnegative(),
    status: z
      .enum(['Pending', 'Gift Wrapping', 'Out for Delivery', 'Delivered', 'pending_confirmation', 'confirmed', 'dispatched'])
      .optional(),
  })
  .passthrough();

const orderStatusSchema = z.object({
  status: z.enum(['Pending', 'Gift Wrapping', 'Out for Delivery', 'Delivered', 'pending_confirmation', 'confirmed', 'dispatched']),
});

router.post('/', validateBody(orderCreateSchema), orderController.createOrder);
router.get('/', requireAuth, requireAdmin, orderController.getOrders);
router.get('/:id', requireAuth, requireAdmin, orderController.getOrderById);
router.patch('/:id/status', requireAuth, requireAdmin, validateBody(orderStatusSchema), orderController.updateOrderStatus);

export default router;
