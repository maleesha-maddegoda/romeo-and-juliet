import { Request, Response, NextFunction } from 'express';
import { orderService } from '../services/orderService';

export const orderController = {
  getOrders: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const orders = await orderService.getAll();
      return res.json({ success: true, count: orders.length, data: orders });
    } catch (error) {
      return next(error);
    }
  },

  getOrderById: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const order = await orderService.getById(req.params.id);
      if (!order) {
        return res.status(404).json({ success: false, message: 'Order not found' });
      }
      return res.json({ success: true, data: order });
    } catch (error) {
      return next(error);
    }
  },

  createOrder: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const order = await orderService.create(req.body);
      return res.status(201).json({ success: true, data: order });
    } catch (error) {
      return next(error);
    }
  },

  updateOrderStatus: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { status } = req.body;
      const order = await orderService.updateStatus(req.params.id, status);
      if (!order) {
        return res.status(404).json({ success: false, message: 'Order not found' });
      }
      return res.json({ success: true, data: order });
    } catch (error) {
      return next(error);
    }
  },
};
