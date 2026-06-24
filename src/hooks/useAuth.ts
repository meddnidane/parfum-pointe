import { useMutation, useQueryClient, useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';
import { useAuthStore } from '../store/useAuthStore';

export const useAuth = () => {
  const { setAuth, logout } = useAuthStore();
  const queryClient = useQueryClient();

  const loginMutation = useMutation({
    mutationFn: async (credentials: Record<string, string>) => {
      const { data } = await api.post('/auth/login', credentials);
      return data;
    },
    onSuccess: (data) => {
      setAuth(data.user, data.access_token);
      queryClient.invalidateQueries({ queryKey: ['user'] });
    },
  });

  const registerMutation = useMutation({
    mutationFn: async (userData: Record<string, string>) => {
      const { data } = await api.post('/auth/register', userData);
      return data;
    },
    onSuccess: (data) => {
      setAuth(data.user, data.access_token);
      queryClient.invalidateQueries({ queryKey: ['user'] });
    },
  });

  const logoutMutation = useMutation({
    mutationFn: async () => {
      await api.post('/auth/logout');
    },
    onSuccess: () => {
      logout();
      queryClient.clear(); // Clear all cached data on logout
    },
    onError: () => {
      // Even if API fails, clear local state
      logout();
      queryClient.clear();
    }
  });

  const useUserProfile = () => useQuery({
    queryKey: ['user', 'profile'],
    queryFn: async () => {
      const { data } = await api.get('/user');
      return data;
    },
    // Only run this query if the user is considered authenticated in the store
    enabled: !!useAuthStore.getState().isAuthenticated,
  });

  return {
    login: loginMutation,
    register: registerMutation,
    logout: logoutMutation,
    useUserProfile,
  };
};
