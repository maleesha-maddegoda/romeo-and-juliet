import { ConciergeInquiry } from '../models/types';
import { getPool, isDatabaseEnabled } from '../db';

let memoryInquiries: ConciergeInquiry[] = [];

interface InquiryRow {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: 'Unread' | 'Resolved';
  created_at: Date | string;
}

const mapInquiry = (row: InquiryRow): ConciergeInquiry => ({
  id: row.id,
  name: row.name,
  email: row.email,
  subject: row.subject,
  message: row.message,
  status: row.status,
  createdAt: new Date(row.created_at).toISOString(),
});

export const inquiryService = {
  getAll: async (): Promise<ConciergeInquiry[]> => {
    if (isDatabaseEnabled()) {
      const res = await getPool().query<InquiryRow>('SELECT * FROM concierge_inquiries ORDER BY created_at DESC');
      return res.rows.map(mapInquiry);
    }
    return memoryInquiries;
  },

  create: async (data: Omit<ConciergeInquiry, 'id' | 'status' | 'createdAt'>): Promise<ConciergeInquiry> => {
    const newInquiry: ConciergeInquiry = {
      ...data,
      id: `inq_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      status: 'Unread',
      createdAt: new Date().toISOString(),
    };

    if (isDatabaseEnabled()) {
      const res = await getPool().query<InquiryRow>(
        `INSERT INTO concierge_inquiries (id, name, email, subject, message, status, created_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
        [
          newInquiry.id,
          newInquiry.name,
          newInquiry.email,
          newInquiry.subject,
          newInquiry.message,
          newInquiry.status,
          newInquiry.createdAt,
        ]
      );
      return mapInquiry(res.rows[0]);
    }

    memoryInquiries.unshift(newInquiry);
    return newInquiry;
  },

  updateStatus: async (id: string, status: 'Unread' | 'Resolved'): Promise<ConciergeInquiry | null> => {
    if (isDatabaseEnabled()) {
      const res = await getPool().query<InquiryRow>(
        'UPDATE concierge_inquiries SET status = $2, updated_at = CURRENT_TIMESTAMP WHERE id = $1 RETURNING *',
        [id, status]
      );
      return res.rows[0] ? mapInquiry(res.rows[0]) : null;
    }

    const inquiry = memoryInquiries.find((i) => i.id === id);
    if (!inquiry) return null;
    inquiry.status = status;
    return inquiry;
  },

  delete: async (id: string): Promise<boolean> => {
    if (isDatabaseEnabled()) {
      const res = await getPool().query('DELETE FROM concierge_inquiries WHERE id = $1', [id]);
      return (res.rowCount || 0) > 0;
    }
    const prev = memoryInquiries.length;
    memoryInquiries = memoryInquiries.filter((i) => i.id !== id);
    return memoryInquiries.length < prev;
  },
};
