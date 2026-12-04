import { Request, Response, NextFunction } from 'express';
import { inquiryService } from '../services/inquiryService';

export const inquiryController = {
  getInquiries: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const inquiries = await inquiryService.getAll();
      return res.json({ success: true, count: inquiries.length, data: inquiries });
    } catch (error) {
      return next(error);
    }
  },

  createInquiry: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const inquiry = await inquiryService.create(req.body);
      return res.status(201).json({ success: true, data: inquiry });
    } catch (error) {
      return next(error);
    }
  },

  updateInquiryStatus: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { status } = req.body;
      const inquiry = await inquiryService.updateStatus(req.params.id, status);
      if (!inquiry) {
        return res.status(404).json({ success: false, message: 'Inquiry not found' });
      }
      return res.json({ success: true, data: inquiry });
    } catch (error) {
      return next(error);
    }
  },

  deleteInquiry: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const deleted = await inquiryService.delete(req.params.id);
      if (!deleted) {
        return res.status(404).json({ success: false, message: 'Inquiry not found' });
      }
      return res.json({ success: true, message: 'Inquiry deleted successfully' });
    } catch (error) {
      return next(error);
    }
  },
};
