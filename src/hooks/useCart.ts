import { useMutation } from '@tanstack/react-query';
import { api } from '../lib/api';
import { useCartStore } from '../store/useCartStore';

export const useCart = () => {
  const cartStore = useCartStore();

  const syncMutation = useMutation({
    mutationFn: async (items: any[]) => {
      // In a real scenario, this would sync local cart to server after login
      const { data } = await api.post('/cart/sync', { items });
      return data;
    }
  });

  const applyCouponMutation = useMutation({
    mutationFn: async (code: string) => {
      const { data } = await api.get(`/coupons/${code}/validate`);
      return data;
    }
  });

  return {
    ...cartStore, // Expose all zustand store methods directly
    syncWithServer: syncMutation,
    applyCoupon: applyCouponMutation,
  };
};
