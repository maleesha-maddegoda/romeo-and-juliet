import { Request, Response, NextFunction } from 'express';
import { authService } from '../services/authService';
import { AuthenticatedRequest } from '../middleware/auth';

export const authController = {
  login: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { email, password } = req.body;
      const result = await authService.login(email, password);
      if (!result) {
        return res.status(401).json({ success: false, message: 'Invalid email or password' });
      }
      return res.json({ success: true, data: result });
    } catch (error) {
      return next(error);
    }
  },

  register: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { name, email, password } = req.body;
      const result = await authService.register(name, email, password);
      if (!result) {
        return res.status(409).json({ success: false, message: 'An account with this email already exists.' });
      }
      return res.status(201).json({ success: true, data: result });
    } catch (error) {
      return next(error);
    }
  },

  getCurrentUser: async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const userId = req.user?.id || (req.headers['x-user-id'] as string);
      if (!userId) {
        return res.status(401).json({ success: false, message: 'Authentication required' });
      }

      const user = await authService.getById(userId);
      if (!user) {
        return res.status(404).json({ success: false, message: 'User not found' });
      }

      return res.json({ success: true, data: user });
    } catch (error) {
      return next(error);
    }
  },
};
