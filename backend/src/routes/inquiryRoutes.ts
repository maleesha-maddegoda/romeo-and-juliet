import { Router } from 'express';
import { z } from 'zod';
import { inquiryController } from '../controllers/inquiryController';
import { requireAuth, requireAdmin } from '../middleware/auth';
import { validateBody } from '../middleware/validate';

const router = Router();

const inquiryCreateSchema = z.object({
  name: z.string().trim().min(1, 'Name is required'),
  email: z.string().trim().email('Valid email is required'),
  subject: z.string().trim().min(1, 'Subject is required'),
  message: z.string().trim().min(1, 'Message is required'),
});

const inquiryStatusSchema = z.object({
  status: z.enum(['Unread', 'Resolved']),
});

router.post('/', validateBody(inquiryCreateSchema), inquiryController.createInquiry);
router.get('/', requireAuth, requireAdmin, inquiryController.getInquiries);
router.patch('/:id/status', requireAuth, requireAdmin, validateBody(inquiryStatusSchema), inquiryController.updateInquiryStatus);
router.delete('/:id', requireAuth, requireAdmin, inquiryController.deleteInquiry);

export default router;
