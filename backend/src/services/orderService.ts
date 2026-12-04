import { CartItem, OrderRequest, OrderStatus, Product } from '../models/types';
import { getPool, isDatabaseEnabled } from '../db';

let memoryOrders: OrderRequest[] = [];

interface OrderRow {
  id: string;
  order_number: string;
  customer_name: string;
  customer_phone: string;
  customer_email: string;
  customer_address: string;
  customer_city: string;
  customer_postal_code: string | null;
  customer_notes: string | null;
  gift_wrap: boolean;
  gift_message: string | null;
  subtotal: string | number;
  delivery_fee: string | number;
  discount: string | number;
  total: string | number;
  status: OrderStatus;
  created_at: Date | string;
}

interface OrderItemRow {
  id: string;
  order_id: string;
  product_id: string | null;
  product_name: string;
  quantity: number;
  unit_price: string | number;
  selected_variants: Record<string, string> | null;
  product_snapshot: Product | null;
}

const mapOrder = (row: OrderRow, itemRows: OrderItemRow[]): OrderRequest => ({
  id: row.id,
  orderNumber: row.order_number,
  items: itemRows.map((item) => ({
    product: item.product_snapshot || {
      id: item.product_id || 'unknown',
      slug: item.product_name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      name: item.product_name,
      subtitle: '',
      description: '',
      price: Number(item.unit_price),
      collection: 'romeo',
      category: 'Gifts & Special Collections',
      image: '/logo-icon.png',
      galleryImages: ['/logo-icon.png'],
      stockStatus: 'in_stock',
      rating: 5,
      reviewCount: 0,
      tags: [],
      specifications: {},
      createdAt: new Date(row.created_at).toISOString(),
    },
    quantity: item.quantity,
    selectedVariants: item.selected_variants || {},
  })),
  customer: {
    fullName: row.customer_name,
    phone: row.customer_phone,
    email: row.customer_email,
    address: row.customer_address,
    city: row.customer_city,
    postalCode: row.customer_postal_code || undefined,
    notes: row.customer_notes || undefined,
    giftWrap: Boolean(row.gift_wrap),
    giftMessage: row.gift_message || undefined,
  },
  subtotal: Number(row.subtotal),
  deliveryFee: Number(row.delivery_fee),
  discount: Number(row.discount),
  total: Number(row.total),
  createdAt: new Date(row.created_at).toISOString(),
  status: row.status,
});

export const orderService = {
  getAll: async (): Promise<OrderRequest[]> => {
    if (isDatabaseEnabled()) {
      const pool = getPool();
      const ordersRes = await pool.query<OrderRow>('SELECT * FROM orders ORDER BY created_at DESC');
      if (ordersRes.rows.length === 0) return [];

      const itemsRes = await pool.query<OrderItemRow>('SELECT * FROM order_items ORDER BY created_at ASC');
      const itemsByOrder = new Map<string, OrderItemRow[]>();
      for (const item of itemsRes.rows) {
        const list = itemsByOrder.get(item.order_id) || [];
        list.push(item);
        itemsByOrder.set(item.order_id, list);
      }

      return ordersRes.rows.map((order) => mapOrder(order, itemsByOrder.get(order.id) || []));
    }

    return memoryOrders;
  },

  getById: async (id: string): Promise<OrderRequest | undefined> => {
    if (isDatabaseEnabled()) {
      const pool = getPool();
      const orderRes = await pool.query<OrderRow>('SELECT * FROM orders WHERE id = $1 LIMIT 1', [id]);
      const orderRow = orderRes.rows[0];
      if (!orderRow) return undefined;

      const itemsRes = await pool.query<OrderItemRow>('SELECT * FROM order_items WHERE order_id = $1', [id]);
      return mapOrder(orderRow, itemsRes.rows);
    }

    return memoryOrders.find((o) => o.id === id);
  },

  create: async (
    orderData: Omit<OrderRequest, 'id' | 'orderNumber' | 'createdAt'> & { id?: string; orderNumber?: string }
  ): Promise<OrderRequest> => {
    const newOrder: OrderRequest = {
      ...orderData,
      id: orderData.id || `ord_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      orderNumber: orderData.orderNumber || `RJ-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
      status: orderData.status || 'Pending',
    };

    if (isDatabaseEnabled()) {
      const pool = getPool();
      const client = await pool.connect();
      try {
        await client.query('BEGIN');
        await client.query(
          `INSERT INTO orders (
            id, order_number, customer_name, customer_phone, customer_email,
            customer_address, customer_city, customer_postal_code, customer_notes,
            gift_wrap, gift_message, subtotal, delivery_fee, discount, total, status, created_at
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17)`,
          [
            newOrder.id,
            newOrder.orderNumber,
            newOrder.customer.fullName,
            newOrder.customer.phone,
            newOrder.customer.email,
            newOrder.customer.address,
            newOrder.customer.city,
            newOrder.customer.postalCode || null,
            newOrder.customer.notes || null,
            Boolean(newOrder.customer.giftWrap),
            newOrder.customer.giftMessage || null,
            newOrder.subtotal,
            newOrder.deliveryFee,
            newOrder.discount,
            newOrder.total,
            newOrder.status,
            newOrder.createdAt,
          ]
        );

        for (let i = 0; i < newOrder.items.length; i++) {
          const item: CartItem = newOrder.items[i];
          const itemId = `oi_${Date.now()}_${i}_${Math.random().toString(36).substring(2, 6)}`;
          await client.query(
            `INSERT INTO order_items (
              id, order_id, product_id, product_name, quantity, unit_price, selected_variants, product_snapshot
            ) VALUES ($1, $2, $3, $4, $5, $6, $7::jsonb, $8::jsonb)`,
            [
              itemId,
              newOrder.id,
              item.product.id || null,
              item.product.name,
              item.quantity,
              item.product.price,
              JSON.stringify(item.selectedVariants || {}),
              JSON.stringify(item.product),
            ]
          );
        }

        await client.query('COMMIT');
        return newOrder;
      } catch (err) {
        await client.query('ROLLBACK');
        throw err;
      } finally {
        client.release();
      }
    }

    memoryOrders.unshift(newOrder);
    return newOrder;
  },

  updateStatus: async (id: string, status: OrderStatus): Promise<OrderRequest | null> => {
    if (isDatabaseEnabled()) {
      const pool = getPool();
      const res = await pool.query<OrderRow>(
        'UPDATE orders SET status = $2, updated_at = CURRENT_TIMESTAMP WHERE id = $1 RETURNING *',
        [id, status]
      );
      if (!res.rows[0]) return null;
      const itemsRes = await pool.query<OrderItemRow>('SELECT * FROM order_items WHERE order_id = $1', [id]);
      return mapOrder(res.rows[0], itemsRes.rows);
    }

    const order = memoryOrders.find((o) => o.id === id);
    if (!order) return null;
    order.status = status;
    return order;
  },
};
