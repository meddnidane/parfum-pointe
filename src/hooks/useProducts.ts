import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../lib/api';
import { productService } from '../services/productService';
import type { Product } from '../services/productService';

export const useProducts = () => {
  const queryClient = useQueryClient();

  const getCollections = () => useQuery({
    queryKey: ['collections'],
    queryFn: () => api.get('/collections').then(res => res.data),
  });

  const getCollectionBySlug = (slug: string) => useQuery({
    queryKey: ['collections', slug],
    queryFn: () => api.get(`/collections/${slug}`).then(res => res.data),
    enabled: !!slug,
  });

  const getProducts = (params?: Record<string, any>) => useQuery({
    queryKey: ['products', params],
    queryFn: () => productService.getProducts(params),
  });

  const getProduct = (id: number | string) => useQuery({
    queryKey: ['products', id],
    queryFn: () => productService.getProduct(id),
    enabled: !!id,
  });

  const createProduct = useMutation({
    mutationFn: (data: Partial<Product> | FormData) => productService.createProduct(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });

  const updateProduct = useMutation({
    mutationFn: ({ id, data }: { id: number | string, data: Partial<Product> | FormData }) => 
      productService.updateProduct(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['products', variables.id] });
    },
  });

  const deleteProduct = useMutation({
    mutationFn: (id: number | string) => productService.deleteProduct(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });

  const getPacks = () => useQuery({
    queryKey: ['packs'],
    queryFn: () => api.get('/packs').then(res => res.data),
  });

  const getBuilderDecants = () => useQuery({
    queryKey: ['packs', 'builder'],
    queryFn: () => api.get('/packs/builder').then(res => res.data),
  });

  return {
    getCollections,
    getCollectionBySlug,
    getProducts,
    getProduct,
    createProduct,
    updateProduct,
    deleteProduct,
    getPacks,
    getBuilderDecants,
  };
};
