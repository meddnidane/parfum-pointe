import { useQuery, useMutation } from '@tanstack/react-query';
import { api } from '../lib/api';

export const useShipping = () => {

  const useRates = () => useQuery({
    queryKey: ['shipping', 'rates'],
    queryFn: async () => {
      const { data } = await api.get('/shipping/rates');
      return data;
    },
    staleTime: 1000 * 60 * 60, // 1 hour, rates don't change often
  });

  const estimateMutation = useMutation({
    mutationFn: async (params: { city: string, cart_total: number, weight_kg?: number }) => {
      const { data } = await api.post('/shipping/estimate', params);
      return data;
    }
  });

  return {
    useRates,
    estimate: estimateMutation,
  };
};
