import { Request, Response } from 'express';
import { authService } from '../services/authService';

export const authController = {
  login: (req: Request, res: Response) => {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required' });
    }

    const result = authService.login(email, password);
    if (!result) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    res.json({ success: true, data: result });
  },

  register: (req: Request, res: Response) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Name, email and password are required' });
    }

    const result = authService.register(name, email, password);
    if (!result) {
      return res.status(409).json({ success: false, message: 'Email already registered' });
    }

    res.status(201).json({ success: true, data: result });
  },

  getCurrentUser: (req: Request, res: Response) => {
    const userId = req.headers['x-user-id'] as string;
    if (!userId) {
      return res.status(400).json({ success: false, message: 'User ID missing' });
    }

    const user = authService.getById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.json({ success: true, data: user });
  },
};
