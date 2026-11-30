import { Router } from 'express';
import { inquiryController } from '../controllers/inquiryController';

const router = Router();

router.get('/', inquiryController.getInquiries);
router.post('/', inquiryController.createInquiry);
router.patch('/:id/status', inquiryController.updateInquiryStatus);

export default router;
