import React, { createContext, useContext, useState, useEffect } from 'react';
import { OrderRequest, OrderStatus, ConciergeInquiry } from '../types';
import { apiRequest } from '../services/api';
import { useAuth } from './AuthContext';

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
        selectedVariants: { Strap: 'Midnight Black Leather' },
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
      giftMessage:
        'To my dearest Juliet, happy 5th anniversary. Every second with you is my favourite chapter. Forever yours, Ruwan.',
    },
    subtotal: 36500,
    deliveryFee: 0,
    discount: 0,
    total: 36500,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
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
        selectedVariants: { Size: 'M (UK 10)' },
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
      giftMessage:
        'Happy Birthday to my soulmate. Wear this tonight for our dinner by the lake. Love always, Ashan.',
    },
    subtotal: 28900,
    deliveryFee: 0,
    discount: 0,
    total: 28900,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(),
    status: 'Gift Wrapping',
  },
];

export const INITIAL_DEMO_INQUIRIES: ConciergeInquiry[] = [
  {
    id: 'inq_001',
    name: 'Naveen Alwis',
    email: 'naveen.alwis@gmail.com',
    subject: 'Bespoke Hamper Customization',
    message:
      'I want to arrange a midnight surprise delivery in Mount Lavinia on Dec 14 for our anniversary with a custom engraved watch and velvet rose hamper. Is this possible?',
    status: 'Unread',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
  },
  {
    id: 'inq_002',
    name: 'Tarushi Perera',
    email: 'tarushi.p@outlook.com',
    subject: 'Ring Sizing Consultation',
    message:
      'I am looking at the Astoria Rose Gold ring for my partner. Can I request a private sizing consultation or sample ring sizer sent discreetly before placing the final order?',
    status: 'Resolved',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 14).toISOString(),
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
  const { isAdmin } = useAuth();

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

  // Fetch live orders and inquiries when logged in as Admin
  useEffect(() => {
    if (!isAdmin) return;

    apiRequest<OrderRequest[]>('/orders')
      .then((remoteOrders) => {
        if (Array.isArray(remoteOrders) && remoteOrders.length > 0) {
          persistOrders(remoteOrders);
        }
      })
      .catch(() => {
        // Keep cached orders when backend is offline
      });

    apiRequest<ConciergeInquiry[]>('/inquiries')
      .then((remoteInquiries) => {
        if (Array.isArray(remoteInquiries) && remoteInquiries.length > 0) {
          persistInquiries(remoteInquiries);
        }
      })
      .catch(() => {
        // Keep cached inquiries when backend is offline
      });
  }, [isAdmin]);

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    const next = orders.map((o) => (o.id === orderId ? { ...o, status } : o));
    persistOrders(next);

    apiRequest<OrderRequest>(`/orders/${encodeURIComponent(orderId)}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }).catch(() => {
      // Keep optimistic state
    });
  };

  const addOrder = (order: OrderRequest) => {
    const next = [order, ...orders];
    persistOrders(next);

    apiRequest<OrderRequest>('/orders', {
      method: 'POST',
      body: JSON.stringify(order),
    })
      .then((created) => {
        setOrders((curr) => {
          const synced = curr.map((o) => (o.id === order.id ? created : o));
          try {
            localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(synced));
          } catch {
            // ignore
          }
          return synced;
        });
      })
      .catch(() => {
        // Keep local order if offline
      });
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

    apiRequest<ConciergeInquiry>('/inquiries', {
      method: 'POST',
      body: JSON.stringify(data),
    })
      .then((created) => {
        setInquiries((curr) => {
          const synced = curr.map((inq) => (inq.id === newInquiry.id ? created : inq));
          try {
            localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(synced));
          } catch {
            // ignore
          }
          return synced;
        });
      })
      .catch(() => {
        // Keep local inquiry if offline
      });
  };

  const updateInquiryStatus = (id: string, status: 'Unread' | 'Resolved') => {
    const next = inquiries.map((inq) => (inq.id === id ? { ...inq, status } : inq));
    persistInquiries(next);

    apiRequest<ConciergeInquiry>(`/inquiries/${encodeURIComponent(id)}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }).catch(() => {
      // Keep optimistic state
    });
  };

  const deleteInquiry = (id: string) => {
    const next = inquiries.filter((inq) => inq.id !== id);
    persistInquiries(next);

    apiRequest(`/inquiries/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    }).catch(() => {
      // Keep optimistic state
    });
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
