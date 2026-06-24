import { api } from '../lib/api';

export interface OrderItem {
  id: number;
  order_id: number;
  product_id: number;
  product_name: string;
  quantity: number;
  unit_price: number;
  total_price: number;
  product?: {
    name: string;
    image_url: string;
  };
}

export interface Order {
  id: number;
  order_number: string;
  user_id: number | null;
  guest_name: string | null;
  guest_email: string | null;
  guest_phone: string | null;
  status: 'pending' | 'paid' | 'cancelled' | 'shipped' | 'delivered';
  total_amount: number;
  shipping_amount: number;
  discount_amount: number;
  shipping_address: {
    address_line_1: string;
    city: string;
  };
  payment_method: string;
  created_at: string;
  items?: OrderItem[];
  user?: {
    name: string;
    email: string;
  };
}

export const orderService = {
  createOrder: async (orderData: any) => {
    const { data } = await api.post('/checkout', orderData);
    return data;
  },

  getUserOrders: async () => {
    const { data } = await api.get('/user/orders');
    return data;
  },

  getUserOrder: async (id: string | number) => {
    const { data } = await api.get(`/user/orders/${id}`);
    return data;
  },

  // Admin methods
  getAllOrders: async (params?: Record<string, any>) => {
    const { data } = await api.get('/admin/orders', { params });
    return data;
  },

  updateOrderStatus: async (id: string | number, status: string) => {
    const { data } = await api.put(`/admin/orders/${id}/status`, { status });
    return data;
  },

  getOrderById: async (id: string | number) => {
    const { data } = await api.get(`/admin/orders/${id}`);
    return data;
  },

  trackOrder: async (orderNumber: string, email: string) => {
    const { data } = await api.get('/orders/track', {
      params: { order_number: orderNumber, email },
    });
    return data;
  },
};
