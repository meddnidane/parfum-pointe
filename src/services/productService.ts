import { api } from '../lib/api';

export interface Product {
  id?: number;
  collection_id?: number | null;
  seller_id?: number | null;
  name: string;
  brand?: string | null;
  description?: string | null;
  price: number;
  promoPrice?: number | null;
  stock: number;
  size_ml: number;
  gender?: 'men' | 'women' | 'unisex' | null;
  image?: string | null;
  image_url?: string | null;
  slug?: string;
  is_active?: boolean;
  collection?: any;
  seller?: any;
  created_at?: string;
}

export const productService = {
  getProducts: async (params?: Record<string, any>) => {
    const { data } = await api.get('/products', { params });
    return data;
  },

  getProduct: async (id: number | string) => {
    const { data } = await api.get(`/products/${id}`);
    return data;
  },

  createProduct: async (productData: Partial<Product> | FormData) => {
    const headers = productData instanceof FormData 
      ? { 'Content-Type': 'multipart/form-data' }
      : {};
    const { data } = await api.post('/admin/products', productData, { headers });
    return data;
  },

  updateProduct: async (id: number | string, productData: Partial<Product> | FormData) => {
    if (productData instanceof FormData) {
      // Laravel often has issues with PUT + multipart/form-data, 
      // so we use POST with _method=PUT
      productData.append('_method', 'PUT');
      const { data } = await api.post(`/admin/products/${id}`, productData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      return data;
    } else {
      const { data } = await api.put(`/admin/products/${id}`, productData);
      return data;
    }
  },

  deleteProduct: async (id: number | string) => {
    const { data } = await api.delete(`/admin/products/${id}`);
    return data;
  },
};
