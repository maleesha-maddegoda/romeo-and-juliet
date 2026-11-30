import { Request, Response } from 'express';
import { inquiryService } from '../services/inquiryService';

export const inquiryController = {
  getInquiries: (req: Request, res: Response) => {
    const inquiries = inquiryService.getAll();
    res.json({ success: true, count: inquiries.length, data: inquiries });
  },

  createInquiry: (req: Request, res: Response) => {
    const inquiry = inquiryService.create(req.body);
    res.status(201).json({ success: true, data: inquiry });
  },

  updateInquiryStatus: (req: Request, res: Response) => {
    const { status } = req.body;
    if (!status || !['Unread', 'Resolved'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Valid status required (Unread or Resolved)' });
    }

    const inquiry = inquiryService.updateStatus(req.params.id, status);
    if (!inquiry) {
      return res.status(404).json({ success: false, message: 'Inquiry not found' });
    }
    res.json({ success: true, data: inquiry });
  },
};
