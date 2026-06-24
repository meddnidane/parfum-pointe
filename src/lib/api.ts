import axios, { AxiosError } from 'axios';
import { useAuthStore } from '../store/useAuthStore';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  withCredentials: true, // Important for Sanctum CSRF cookies if on same domain
});

// Request Interceptor
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Response Interceptor for Error Handling
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    // Check if it's an authentication error (401)
    if (error.response?.status === 401) {
      // Clear auth state using store
      useAuthStore.getState().logout();
      
      // Dispatch custom event to notify auth store
      window.dispatchEvent(new Event('auth-expired'));
      
      // We don't forcefully redirect here to let the router handle it
    }

    // You can also handle 403 Forbidden globally
    if (error.response?.status === 403) {
      console.error('Accès refusé. Privilèges insuffisants.');
    }

    return Promise.reject(error);
  }
);
