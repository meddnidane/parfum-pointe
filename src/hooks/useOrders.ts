import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../lib/api';
import { useAuthStore } from '../store/useAuthStore';

export const useOrders = () => {
  const queryClient = useQueryClient();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const useUserOrders = () => useQuery({
    queryKey: ['orders', 'user'],
    queryFn: async () => {
      const { data } = await api.get('/user/orders');
      return data;
    },
    enabled: isAuthenticated,
  });

  const useOrderDetails = (id: string) => useQuery({
    queryKey: ['orders', id],
    queryFn: async () => {
      const { data } = await api.get(`/user/orders/${id}`);
      return data;
    },
    enabled: isAuthenticated && !!id,
  });

  const checkoutMutation = useMutation({
    mutationFn: async (orderData: any) => {
      const { data } = await api.post('/checkout', orderData);
      return data;
    },
    onSuccess: () => {
      // If user is logged in, invalidate their orders list so the new one appears
      if (isAuthenticated) {
        queryClient.invalidateQueries({ queryKey: ['orders', 'user'] });
      }
    }
  });

  return {
    useUserOrders,
    useOrderDetails,
    checkout: checkoutMutation,
  };
};
