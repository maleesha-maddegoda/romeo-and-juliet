import { Router } from 'express';
import authRoutes from './authRoutes';
import productRoutes from './productRoutes';
import orderRoutes from './orderRoutes';
import inquiryRoutes from './inquiryRoutes';
import { isDatabaseEnabled } from '../db';

const router = Router();

router.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'Romeo & Juliet API',
    database: isDatabaseEnabled() ? 'postgresql' : 'in-memory',
  });
});

router.use('/auth', authRoutes);
router.use('/products', productRoutes);
router.use('/orders', orderRoutes);
router.use('/inquiries', inquiryRoutes);

export default router;
