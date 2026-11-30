import { OrderRequest, OrderStatus } from '../models/types';

let orders: OrderRequest[] = [];

export const orderService = {
  getAll: () => orders,

  getById: (id: string) => orders.find((o) => o.id === id),

  create: (orderData: Omit<OrderRequest, 'id' | 'orderNumber' | 'createdAt'>) => {
    const newOrder: OrderRequest = {
      ...orderData,
      id: `ord_${Date.now()}`,
      orderNumber: `RJ-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
    };
    orders.unshift(newOrder);
    return newOrder;
  },

  updateStatus: (id: string, status: OrderStatus) => {
    const order = orders.find((o) => o.id === id);
    if (!order) return null;
    order.status = status;
    return order;
  },
};
