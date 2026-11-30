import { ConciergeInquiry } from '../models/types';

let inquiries: ConciergeInquiry[] = [];

export const inquiryService = {
  getAll: () => inquiries,

  create: (data: Omit<ConciergeInquiry, 'id' | 'status' | 'createdAt'>) => {
    const newInquiry: ConciergeInquiry = {
      ...data,
      id: `inq_${Date.now()}`,
      status: 'Unread',
      createdAt: new Date().toISOString(),
    };
    inquiries.unshift(newInquiry);
    return newInquiry;
  },

  updateStatus: (id: string, status: 'Unread' | 'Resolved') => {
    const inquiry = inquiries.find((i) => i.id === id);
    if (!inquiry) return null;
    inquiry.status = status;
    return inquiry;
  },
};
