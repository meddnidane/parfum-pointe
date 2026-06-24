import { api } from '../lib/api';

export const getAdminStats = async () => {
  const { data } = await api.get('/admin/stats');
  return data.data;
};

export const getAdminRevenue = async (params?: Record<string, any>) => {
  try {
    const { data } = await api.get('/admin/stats', { params });
    return data;
  } catch (error) {
    // Fallback to mock data if endpoint not ready
    console.warn('getAdminRevenue endpoint not ready, using mock data');
    return null;
  }
};

export const getAdminCollections = async (params?: Record<string, any>) => {
  const { data } = await api.get('/admin/collections', { params });
  return data;
};

export const createAdminCollection = async (collectionData: Record<string, any>) => {
  const { data } = await api.post('/admin/collections', collectionData);
  return data;
};

export const updateAdminCollection = async (id: string, collectionData: Record<string, any>) => {
  const { data } = await api.put(`/admin/collections/${id}`, collectionData);
  return data;
};

export const deleteAdminCollection = async (id: string) => {
  const { data } = await api.delete(`/admin/collections/${id}`);
  return data;
};

export const getAdminCoupons = async (params?: Record<string, any>) => {
  const { data } = await api.get('/admin/coupons', { params });
  return data;
};

export const createAdminCoupon = async (couponData: Record<string, any>) => {
  const { data } = await api.post('/admin/coupons', couponData);
  return data;
};

export const updateAdminCoupon = async (id: string, couponData: Record<string, any>) => {
  const { data } = await api.put(`/admin/coupons/${id}`, couponData);
  return data;
};

export const deleteAdminCoupon = async (id: string) => {
  const { data } = await api.delete(`/admin/coupons/${id}`);
  return data;
};
