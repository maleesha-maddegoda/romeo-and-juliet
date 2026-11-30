import React, { createContext, useContext, useState, useEffect } from 'react';
import { OrderRequest, OrderStatus, ConciergeInquiry } from '../types';

export const INITIAL_DEMO_ORDERS: OrderRequest[] = [
  {
    id: 'ord_lk_001',
    orderNumber: 'RJ-7821',
    items: [
      {
        product: {
          id: 'ROM-WATCH-001',
          slug: 'astral-chronograph-watch',
          name: 'Astral Chronograph Watch',
          subtitle: 'Dual-timezone horology with sapphire crystal',
          description: 'A masterpiece of horology designed for the modern gentleman.',
          price: 36500,
          collection: 'romeo',
          category: 'Watches',
          image: '/images/romeo/watches/astral-chronograph-product.jpg',
          galleryImages: ['/images/romeo/watches/astral-chronograph-product.jpg'],
          stockStatus: 'in_stock',
          rating: 5,
          reviewCount: 14,
          tags: ['watch', 'luxury'],
          specifications: { Movement: 'Japanese Quartz', Glass: 'Sapphire' },
          createdAt: '2026-02-01T10:00:00.000Z',
        },
        quantity: 1,
        selectedVariants: { 'Strap': 'Midnight Black Leather' },
      },
    ],
    customer: {
      fullName: 'Dr. Ruwan Jayasuriya',
      phone: '+94 77 821 4409',
      email: 'ruwan.jayasuriya@lankahealth.lk',
      address: 'No. 42, Independence Avenue, Cinnamon Gardens',
      city: 'Colombo 07',
      postalCode: '00700',
      notes: 'Please ensure packaging is 100% unbranded. Hand directly to me at the clinic entrance.',
      giftWrap: true,
      giftMessage: 'To my dearest Juliet, happy 5th anniversary. Every second with you is my favourite chapter. Forever yours, Ruwan.',
    },
    subtotal: 36500,
    deliveryFee: 0,
    discount: 0,
    total: 36500,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(), // 3 hours ago
    status: 'Out for Delivery',
  },
  {
    id: 'ord_lk_002',
    orderNumber: 'RJ-7822',
    items: [
      {
        product: {
          id: 'JUL-FASHION-001',
          slug: 'midnight-silk-wrap-dress',
          name: 'Midnight Silk Wrap Dress',
          subtitle: '100% mulberry silk with cascading hemline',
          description: 'Sensual, fluid midnight black silk designed for romantic evening dinners.',
          price: 28900,
          collection: 'juliet',
          category: 'Dresses & Fashion',
          image: '/images/juliet/dresses/midnight-silk-dress-product.jpg',
          galleryImages: ['/images/juliet/dresses/midnight-silk-dress-product.jpg'],
          stockStatus: 'in_stock',
          rating: 4.9,
          reviewCount: 22,
          tags: ['dress', 'silk'],
          specifications: { Material: '100% Mulberry Silk', Care: 'Dry Clean Only' },
          createdAt: '2026-02-02T10:00:00.000Z',
        },
        quantity: 1,
        selectedVariants: { 'Size': 'M (UK 10)' },
      },
    ],
    customer: {
      fullName: 'Anuki Wickramasinghe',
      phone: '+94 71 390 1284',
      email: 'anuki.w@designstudio.lk',
      address: 'Villa 18, Rajapihilla Mawatha',
      city: 'Kandy',
      postalCode: '20000',
      notes: 'Delivery before 5:00 PM today if possible for our evening dinner.',
      giftWrap: true,
      giftMessage: 'Happy Birthday to my soulmate. Wear this tonight for our dinner by the lake. Love always, Ashan.',
    },
    subtotal: 28900,
    deliveryFee: 0,
    discount: 0,
    total: 28900,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(), // 8 hours ago
    status: 'Gift Wrapping',
  },
  {
    id: 'ord_lk_003',
    orderNumber: 'RJ-7823',
    items: [
      {
        product: {
          id: 'ROM-FASHION-001',
          slug: 'oversized-heavyweight-black-tee',
          name: 'Atelier Heavyweight Oversized Black T-Shirt',
          subtitle: '280 GSM luxury combed cotton with tailored silhouette',
          description: 'The definitive luxury staple for his casual wardrobe.',
          price: 8900,
          collection: 'romeo',
          category: 'Fashion & Clothing',
          image: '/images/romeo/fashion/oversized-black-tee-product.jpg',
          galleryImages: ['/images/romeo/fashion/oversized-black-tee-product.jpg'],
          stockStatus: 'in_stock',
          rating: 4.8,
          reviewCount: 31,
          tags: ['tshirt', 'luxury'],
          specifications: { GSM: '280', Fit: 'Relaxed Drop Shoulder' },
          createdAt: '2026-02-03T10:00:00.000Z',
        },
        quantity: 1,
        selectedVariants: { 'Size': 'L' },
      },
      {
        product: {
          id: 'ROM-WALLET-001',
          slug: 'saffiano-leather-bifold-wallet',
          name: 'Saffiano Leather Slim Cardholder',
          subtitle: 'Full-grain calfskin with RFID protection',
          description: 'Understated elegance for everyday pocket carry.',
          price: 5900,
          collection: 'romeo',
          category: 'Wallets & Belts',
          image: '/images/romeo/wallets/leather-wallet-product.jpg',
          galleryImages: ['/images/romeo/wallets/leather-wallet-product.jpg'],
          stockStatus: 'in_stock',
          rating: 4.9,
          reviewCount: 19,
          tags: ['leather', 'wallet'],
          specifications: { Material: 'Full Grain Leather' },
          createdAt: '2026-02-03T11:00:00.000Z',
        },
        quantity: 1,
        selectedVariants: { 'Color': 'Onyx Black' },
      },
    ],
    customer: {
      fullName: 'Dinuka Senanayake',
      phone: '+94 76 652 9011',
      email: 'dinuka.senanayake@innovatelk.com',
      address: '28/4, Parliament Road',
      city: 'Battaramulla',
      postalCode: '10120',
      notes: 'Call 15 minutes before arrival.',
      giftWrap: true,
      giftMessage: 'Just because you make every single day brighter. Keep inspiring me.',
    },
    subtotal: 14800,
    deliveryFee: 0,
    discount: 0,
    total: 14800,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 18).toISOString(),
    status: 'Pending',
  },
  {
    id: 'ord_lk_004',
    orderNumber: 'RJ-7824',
    items: [
      {
        product: {
          id: 'JUL-JEWEL-001',
          slug: 'astoria-rose-gold-solitaire-pendant',
          name: 'Astoria Rose Gold Diamond Solitaire Ring',
          subtitle: '18K rose gold band with brilliant pavé stones',
          description: 'A timeless testament of devotion designed to capture every beam of light.',
          price: 54000,
          collection: 'juliet',
          category: 'Jewelry',
          image: '/images/juliet/jewelry/rose-gold-necklace-product.jpg',
          galleryImages: ['/images/juliet/jewelry/rose-gold-necklace-product.jpg'],
          stockStatus: 'in_stock',
          rating: 5,
          reviewCount: 8,
          tags: ['jewelry', 'ring', 'diamond'],
          specifications: { Band: '18K Rose Gold', Setting: 'Four-prong Solitaire' },
          createdAt: '2026-02-04T10:00:00.000Z',
        },
        quantity: 1,
        selectedVariants: { 'Ring Size': 'US 6.5' },
      },
    ],
    customer: {
      fullName: 'Shenali Rodrigo',
      phone: '+94 77 119 8734',
      email: 'shenali.r@heritagegalle.com',
      address: 'No. 15, Church Cross Street, Galle Fort',
      city: 'Galle',
      postalCode: '80000',
      notes: 'Delivered securely to the hotel front desk for Mr. Tariq.',
      giftWrap: true,
      giftMessage: 'From our first sunset in Galle to forever. Will you marry me? 💍',
    },
    subtotal: 54000,
    deliveryFee: 0,
    discount: 0,
    total: 54000,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 36).toISOString(),
    status: 'Delivered',
  },
  {
    id: 'ord_lk_005',
    orderNumber: 'RJ-7825',
    items: [
      {
        product: {
          id: 'ROM-FASHION-002',
          slug: 'luxury-cashmere-knit-sweater',
          name: 'Signature Cashmere Relaxed Knit',
          subtitle: 'Pure Mongolian cashmere knit in charcoal heather',
          description: 'Unmatched warmth and cloud-soft tactile comfort.',
          price: 22500,
          collection: 'romeo',
          category: 'Fashion & Clothing',
          image: '/images/romeo/fashion/luxury-casual-shirt-product.jpg',
          galleryImages: ['/images/romeo/fashion/luxury-casual-shirt-product.jpg'],
          stockStatus: 'in_stock',
          rating: 4.8,
          reviewCount: 16,
          tags: ['knit', 'cashmere'],
          specifications: { Material: '100% Cashmere' },
          createdAt: '2026-02-05T10:00:00.000Z',
        },
        quantity: 1,
        selectedVariants: { 'Size': 'XL' },
      },
    ],
    customer: {
      fullName: 'Malith Fernando',
      phone: '+94 77 445 2390',
      email: 'malith.f@oceansidelk.com',
      address: '74, Porutota Road, Ethukala',
      city: 'Negombo',
      postalCode: '11500',
      notes: 'Leave with security guard if not answering.',
      giftWrap: true,
      giftMessage: 'To the man who holds my heart. Stay warm, my love.',
    },
    subtotal: 22500,
    deliveryFee: 0,
    discount: 0,
    total: 22500,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    status: 'Pending',
  },
  {
    id: 'ord_lk_006',
    orderNumber: 'RJ-7826',
    items: [
      {
        product: {
          id: 'JUL-BEAUTY-001',
          slug: 'velvet-rose-botanical-scent',
          name: 'Velvet Rose Botanical Eau de Parfum & Candle Gift Set',
          subtitle: 'French Damask rose with smoked vanilla and pink peppercorn',
          description: 'An intimate sensory experience created to linger in the memories of lovers.',
          price: 18200,
          collection: 'juliet',
          category: 'Beauty & Skincare',
          image: '/images/juliet/beauty/velvet-rose-dress-product.jpg',
          galleryImages: ['/images/juliet/beauty/velvet-rose-dress-product.jpg'],
          stockStatus: 'in_stock',
          rating: 5,
          reviewCount: 27,
          tags: ['perfume', 'giftset'],
          specifications: { Scent: 'Floral Amber', Size: '100ml + 220g Candle' },
          createdAt: '2026-02-06T10:00:00.000Z',
        },
        quantity: 1,
        selectedVariants: { 'Packaging': 'Signature Pink Silk Box' },
      },
    ],
    customer: {
      fullName: 'Dilani Mendis',
      phone: '+94 70 231 9918',
      email: 'dilani.mendis@creativehouse.lk',
      address: '112/B, Nawala Road',
      city: 'Nugegoda',
      postalCode: '10250',
      notes: 'Deliver discreetly, it is a secret romantic gift for her.',
      giftWrap: true,
      giftMessage: 'Celebrating our first milestone together. Every fragrance will forever remind me of our laughter.',
    },
    subtotal: 18200,
    deliveryFee: 0,
    discount: 0,
    total: 18200,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 60).toISOString(),
    status: 'Gift Wrapping',
  },
];

export const INITIAL_DEMO_INQUIRIES: ConciergeInquiry[] = [
  {
    id: 'inq_001',
    name: 'Naveen Alwis',
    email: 'naveen.alwis@gmail.com',
    subject: 'Bespoke Hamper Customization',
    message: 'I want to arrange a midnight surprise delivery in Mount Lavinia on Dec 14 for our anniversary with a custom engraved watch and velvet rose hamper. Is this possible?',
    status: 'Unread',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
  },
  {
    id: 'inq_002',
    name: 'Tarushi Perera',
    email: 'tarushi.p@outlook.com',
    subject: 'Ring Sizing Consultation',
    message: 'I am looking at the Astoria Rose Gold ring for my partner. Can I request a private sizing consultation or sample ring sizer sent discreetly before placing the final order?',
    status: 'Resolved',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 14).toISOString(),
  },
  {
    id: 'inq_003',
    name: 'Kavinda Weerasinghe',
    email: 'kavinda.w@techlk.com',
    subject: 'Secret Delivery Protocol',
    message: 'I currently work abroad in Dubai and want to send a gift package to Kandy. Can the outer parcel be completely unbranded so she doesn\'t guess what it is until opened on her birthday?',
    status: 'Unread',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 26).toISOString(),
  },
];

interface StoreDataContextType {
  orders: OrderRequest[];
  inquiries: ConciergeInquiry[];
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  addOrder: (order: OrderRequest) => void;
  addInquiry: (inquiry: Omit<ConciergeInquiry, 'id' | 'createdAt' | 'status'>) => void;
  updateInquiryStatus: (id: string, status: 'Unread' | 'Resolved') => void;
  deleteInquiry: (id: string) => void;
}

const StoreDataContext = createContext<StoreDataContextType | undefined>(undefined);

const ORDERS_STORAGE_KEY = 'rj_admin_orders_v1';
const INQUIRIES_STORAGE_KEY = 'rj_concierge_inquiries_v1';

export const StoreDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<OrderRequest[]>(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // fallback
    }
    return INITIAL_DEMO_ORDERS;
  });

  const [inquiries, setInquiries] = useState<ConciergeInquiry[]>(() => {
    try {
      const saved = localStorage.getItem(INQUIRIES_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // fallback
    }
    return INITIAL_DEMO_INQUIRIES;
  });

  // Keep synced to localStorage
  const persistOrders = (updated: OrderRequest[]) => {
    setOrders(updated);
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const persistInquiries = (updated: ConciergeInquiry[]) => {
    setInquiries(updated);
    try {
      localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    const next = orders.map((o) => (o.id === orderId ? { ...o, status } : o));
    persistOrders(next);
  };

  const addOrder = (order: OrderRequest) => {
    const next = [order, ...orders];
    persistOrders(next);
  };

  const addInquiry = (data: Omit<ConciergeInquiry, 'id' | 'createdAt' | 'status'>) => {
    const newInquiry: ConciergeInquiry = {
      ...data,
      id: `inq_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      status: 'Unread',
      createdAt: new Date().toISOString(),
    };
    const next = [newInquiry, ...inquiries];
    persistInquiries(next);
  };

  const updateInquiryStatus = (id: string, status: 'Unread' | 'Resolved') => {
    const next = inquiries.map((inq) => (inq.id === id ? { ...inq, status } : inq));
    persistInquiries(next);
  };

  const deleteInquiry = (id: string) => {
    const next = inquiries.filter((inq) => inq.id !== id);
    persistInquiries(next);
  };

  return (
    <StoreDataContext.Provider
      value={{
        orders,
        inquiries,
        updateOrderStatus,
        addOrder,
        addInquiry,
        updateInquiryStatus,
        deleteInquiry,
      }}
    >
      {children}
    </StoreDataContext.Provider>
  );
};

export const useStoreData = (): StoreDataContextType => {
  const context = useContext(StoreDataContext);
  if (!context) {
    throw new Error('useStoreData must be used within a StoreDataProvider');
  }
  return context;
};
