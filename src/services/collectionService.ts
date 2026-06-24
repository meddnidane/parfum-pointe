import { api } from '../lib/api';

export const getCollections = async () => {
  const response = await api.get('/collections');
  return response.data;
};

export const getCollectionBySlug = async (slug: string) => {
  const response = await api.get(`/collections/${slug}`);
  return response.data;
};
