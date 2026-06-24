import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Search, Package, AlertCircle, CheckCircle2, XCircle } from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getAdminCollections, createAdminCollection, updateAdminCollection, deleteAdminCollection } from '../../services/adminService';
import { toast } from 'sonner';
import ConfirmationModal from '../../components/shared/ConfirmationModal';

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=80';

interface Collection {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  is_active: boolean;
  created_at: string;
}

export default function Collections() {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editingCollection, setEditingCollection] = useState<Collection | null>(null);
  const [collectionToDelete, setCollectionToDelete] = useState<Collection | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    description: '',
    image_url: '',
    is_active: true,
  });

  const queryClient = useQueryClient();
  const perPage = 10;

  const { data: collectionsData, isLoading, isError } = useQuery({
    queryKey: ['adminCollections', { page: currentPage, per_page: perPage, search: searchQuery }],
    queryFn: () => getAdminCollections({ page: currentPage, per_page: perPage, search: searchQuery }),
  });

  const collections = collectionsData?.data || [];
  const meta = collectionsData?.meta || { current_page: 1, last_page: 1, total: 0 };

  // Reset to page 1 when search changes
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  // Mutations
  const createMutation = useMutation({
    mutationFn: createAdminCollection,
    onSuccess: () => {
      toast.success('Collection créée avec succès');
      setIsModalOpen(false);
      resetForm();
      queryClient.invalidateQueries({ queryKey: ['adminCollections'] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Erreur lors de la création');
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => updateAdminCollection(id, data),
    onSuccess: () => {
      toast.success('Collection mise à jour avec succès');
      setIsModalOpen(false);
      resetForm();
      queryClient.invalidateQueries({ queryKey: ['adminCollections'] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Erreur lors de la mise à jour');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteAdminCollection,
    onSuccess: () => {
      toast.success('Collection supprimée avec succès');
      setIsDeleteModalOpen(false);
      setCollectionToDelete(null);
      queryClient.invalidateQueries({ queryKey: ['adminCollections'] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || 'Erreur lors de la suppression');
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingCollection) {
      updateMutation.mutate({ id: editingCollection.id, data: formData });
    } else {
      createMutation.mutate(formData);
    }
  };

  const handleEdit = (collection: Collection) => {
    setEditingCollection(collection);
    setFormData({
      name: collection.name,
      slug: collection.slug,
      description: collection.description || '',
      image_url: collection.image_url || '',
      is_active: collection.is_active,
    });
    setIsModalOpen(true);
  };

  const handleDelete = (collection: Collection) => {
    setCollectionToDelete(collection);
    setIsDeleteModalOpen(true);
  };

  const resetForm = () => {
    setEditingCollection(null);
    setFormData({
      name: '',
      slug: '',
      description: '',
      image_url: '',
      is_active: true,
    });
  };

  if (isLoading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-10 w-64 bg-slate-100 rounded-sm"></div>
        <div className="h-12 bg-slate-50 rounded-sm"></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="bg-white h-80 rounded-sm shadow-sm border border-slate-100"></div>
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center py-24 bg-white rounded-sm border border-slate-100 shadow-sm px-4 text-center">
        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
          <AlertCircle className="w-8 h-8 text-slate-300" />
        </div>
        <h2 className="text-xl font-bold text-slate-900 mb-2">Impossible de charger les collections</h2>
        <p className="text-slate-500 mb-6">Une erreur est survenue lors de la communication avec le serveur.</p>
        <button 
          onClick={() => window.location.reload()}
          className="bg-slate-900 text-white px-6 py-2 font-semibold hover:bg-slate-800 transition-colors rounded-sm text-sm"
        >
          Réessayer
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 mb-1">Collections</h1>
          <p className="text-slate-500 text-sm">Gérez vos collections de parfums.</p>
        </div>
        <button 
          onClick={() => { resetForm(); setIsModalOpen(true); }}
          className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 font-semibold hover:bg-slate-800 transition-colors rounded-sm text-sm"
        >
          <Plus className="w-4 h-4" />
          Ajouter une collection
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-sm shadow-sm border border-slate-100">
        <div className="flex items-center gap-2">
          <Search className="w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Rechercher une collection..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-sm text-slate-600 border-none focus:ring-0 bg-transparent"
          />
        </div>
      </div>

      {/* Collections Grid */}
      {collections.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {collections.map((collection: Collection) => (
              <div key={collection.id} className="bg-white rounded-sm shadow-sm border border-slate-100 overflow-hidden group">
                {/* Image Area */}
                <div className="h-48 bg-slate-50 relative overflow-hidden">
                  <img
                    src={collection.image_url || FALLBACK_IMAGE}
                    alt={collection.name}
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = FALLBACK_IMAGE;
                    }}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 right-3">
                    {collection.is_active ? (
                      <span className="flex items-center gap-1 bg-emerald-50 text-emerald-700 text-xs px-2 py-1 rounded-sm font-medium">
                        <CheckCircle2 className="w-3 h-3" />
                        Active
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 bg-rose-50 text-rose-700 text-xs px-2 py-1 rounded-sm font-medium">
                        <XCircle className="w-3 h-3" />
                        Inactive
                      </span>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-bold text-slate-900 mb-1">{collection.name}</h3>
                  <p className="text-xs text-slate-400 mb-3">/{collection.slug}</p>
                  {collection.description && (
                    <p className="text-sm text-slate-600 line-clamp-2 mb-4">{collection.description}</p>
                  )}

                  {/* Actions */}
                  <div className="flex items-center gap-2 pt-2 border-t border-slate-100 mt-2">
                    <button
                      onClick={() => handleEdit(collection)}
                      className="flex-1 flex items-center justify-center gap-2 text-slate-600 hover:text-slate-900 py-2 text-sm font-medium transition-colors"
                    >
                      <Edit2 className="w-4 h-4" />
                      Modifier
                    </button>
                    <button
                      onClick={() => handleDelete(collection)}
                      className="flex-1 flex items-center justify-center gap-2 text-rose-600 hover:text-rose-700 py-2 text-sm font-medium transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                      Supprimer
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination Controls */}
          {meta.last_page > 1 && (
            <div className="flex items-center justify-between bg-white p-4 rounded-sm shadow-sm border border-slate-100">
              <div className="text-sm text-slate-500">
                Page <span className="font-bold text-slate-900">{meta.current_page}</span> sur <span className="font-bold text-slate-900">{meta.last_page}</span> • Total: <span className="font-bold text-slate-900">{meta.total}</span> collections
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentPage(Math.max(1, meta.current_page - 1))}
                  disabled={meta.current_page === 1}
                  className="px-4 py-2 text-sm font-medium text-slate-600 border border-slate-200 rounded-sm hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  Précédent
                </button>
                {Array.from({ length: Math.min(5, meta.last_page) }, (_, i) => {
                  const page = i + 1;
                  return (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`w-10 h-10 text-sm font-medium rounded-sm transition-all ${
                        meta.current_page === page
                          ? 'bg-slate-900 text-white'
                          : 'text-slate-600 hover:bg-slate-50 border border-slate-200'
                      }`}
                    >
                      {page}
                    </button>
                  );
                })}
                <button
                  onClick={() => setCurrentPage(Math.min(meta.last_page, meta.current_page + 1))}
                  disabled={meta.current_page === meta.last_page}
                  className="px-4 py-2 text-sm font-medium text-slate-600 border border-slate-200 rounded-sm hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  Suivant
                </button>
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="flex flex-col items-center justify-center py-24 bg-white rounded-sm border border-slate-100 shadow-sm">
          <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
            <Package className="w-8 h-8 text-slate-300" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">Aucune collection trouvée</h2>
          <p className="text-slate-500 mb-6">Commencez par créer votre première collection.</p>
          <button 
            onClick={() => { resetForm(); setIsModalOpen(true); }}
            className="bg-slate-900 text-white px-6 py-2 font-semibold hover:bg-slate-800 transition-colors rounded-sm text-sm"
          >
            <Plus className="w-4 h-4 inline mr-2" />
            Créer une collection
          </button>
        </div>
      )}

      {/* Create/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-sm shadow-2xl w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-100">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-900">
                  {editingCollection ? 'Modifier la collection' : 'Nouvelle collection'}
                </h2>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="text-slate-400 hover:text-slate-600"
                >
                  <XCircle className="w-5 h-5" />
                </button>
              </div>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-900 mb-1.5">Nom de la collection *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-sm focus:outline-none focus:border-slate-400"
                  placeholder="Ex: Collection été 2024"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-900 mb-1.5">Slug (optionnel)</label>
                <input
                  type="text"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-sm focus:outline-none focus:border-slate-400"
                  placeholder="collection-ete-2024"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-900 mb-1.5">Description</label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-sm focus:outline-none focus:border-slate-400"
                  placeholder="Une description de votre collection..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-900 mb-1.5">Image URL</label>
                <input
                  type="url"
                  value={formData.image_url}
                  onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-sm focus:outline-none focus:border-slate-400"
                  placeholder="https://..."
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="is_active"
                  checked={formData.is_active}
                  onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                  className="w-4 h-4 text-slate-900 rounded-sm"
                />
                <label htmlFor="is_active" className="text-sm font-medium text-slate-900">Collection active</label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 mt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={createMutation.isPending || updateMutation.isPending}
                  className="px-4 py-2 text-sm font-medium bg-slate-900 text-white rounded-sm hover:bg-slate-800 disabled:opacity-50"
                >
                  {createMutation.isPending || updateMutation.isPending ? 'Enregistrement...' : 'Enregistrer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={() => collectionToDelete && deleteMutation.mutate(collectionToDelete.id)}
        title="Supprimer la collection"
        message={`Êtes-vous sûr de vouloir supprimer "${collectionToDelete?.name}" ? Cette action est irréversible.`}
        confirmLabel="Supprimer"
        isLoading={deleteMutation.isPending}
        variant="danger"
      />
    </div>
  );
}
