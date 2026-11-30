import { Request, Response } from 'express';
import { orderService } from '../services/orderService';

export const orderController = {
  getOrders: (req: Request, res: Response) => {
    const orders = orderService.getAll();
    res.json({ success: true, count: orders.length, data: orders });
  },

  getOrderById: (req: Request, res: Response) => {
    const order = orderService.getById(req.params.id);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }
    res.json({ success: true, data: order });
  },

  createOrder: (req: Request, res: Response) => {
    const order = orderService.create(req.body);
    res.status(201).json({ success: true, data: order });
  },

  updateOrderStatus: (req: Request, res: Response) => {
    const { status } = req.body;
    if (!status) {
      return res.status(400).json({ success: false, message: 'Status is required' });
    }

    const order = orderService.updateStatus(req.params.id, status);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }
    res.json({ success: true, data: order });
  },
};
