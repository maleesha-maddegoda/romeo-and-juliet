import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import { authController } from '../controllers/authController';
import { requireAuth } from '../middleware/auth';
import { validateBody } from '../middleware/validate';

const router = Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many authentication attempts. Please try again later.' },
});

const loginSchema = z.object({
  email: z.string().trim().email('Valid email address is required').max(255),
  password: z.string().min(1, 'Password is required').max(128),
});

const registerSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(120),
  email: z.string().trim().email('Valid email address is required').max(255),
  password: z.string().min(6, 'Password must be at least 6 characters').max(128),
});

router.post('/login', authLimiter, validateBody(loginSchema), authController.login);
router.post('/register', authLimiter, validateBody(registerSchema), authController.register);
router.get('/me', requireAuth, authController.getCurrentUser);

export default router;
