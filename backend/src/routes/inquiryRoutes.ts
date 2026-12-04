import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import { inquiryController } from '../controllers/inquiryController';
import { requireAuth, requireAdmin } from '../middleware/auth';
import { validateBody } from '../middleware/validate';

const router = Router();

const inquiryCreateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many inquiries submitted. Please try again later.' },
});

const inquiryCreateSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(255),
  email: z.string().trim().email('Valid email is required').max(255),
  subject: z.string().trim().min(1, 'Subject is required').max(255),
  message: z.string().trim().min(1, 'Message is required').max(3000),
});

const inquiryStatusSchema = z.object({
  status: z.enum(['Unread', 'Resolved']),
});

router.post('/', inquiryCreateLimiter, validateBody(inquiryCreateSchema), inquiryController.createInquiry);
router.get('/', requireAuth, requireAdmin, inquiryController.getInquiries);
router.patch('/:id/status', requireAuth, requireAdmin, validateBody(inquiryStatusSchema), inquiryController.updateInquiryStatus);
router.delete('/:id', requireAuth, requireAdmin, inquiryController.deleteInquiry);

export default router;
