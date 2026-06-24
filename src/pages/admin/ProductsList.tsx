import React, { useState, useRef } from 'react';
import { Plus, Search, Edit, Trash2, Loader2, X, Upload, Package } from 'lucide-react';
import { useProducts } from '../../hooks/useProducts';
import type { Product } from '../../services/productService';
import { toast } from 'sonner';
import ConfirmationModal from '../../components/shared/ConfirmationModal';

export default function ProductsList() {
  const { getProducts, getCollections, createProduct, updateProduct, deleteProduct } = useProducts();
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 10;
  
  const { data: productsData, isLoading, isError, refetch } = getProducts({ 
    page: currentPage, 
    per_page: perPage 
  });
  const products = Array.isArray(productsData) ? productsData : productsData?.data ?? [];
  const meta = productsData?.meta || { current_page: 1, last_page: 1, total: 0 };
  const { data: collections } = getCollections();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [collectionFilter, setCollectionFilter] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Reset to page 1 when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, collectionFilter]);

  const filteredProducts = (products || []).filter((p: Product) => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         p.brand?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCollection = !collectionFilter || p.collection_id?.toString() === collectionFilter;
    return matchesSearch && matchesCollection;
  });

  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    brand: '',
    description: '',
    price: 0,
    stock: 0,
    size_ml: 100,
    gender: 'unisex',
    collection_id: null,
    is_active: true
  });

  const handleOpenModal = (product: Product | null = null) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        brand: product.brand || '',
        description: product.description || '',
        price: Number(product.price),
        stock: Number(product.stock),
        size_ml: Number(product.size_ml),
        gender: product.gender || 'unisex',
        collection_id: product.collection_id,
        is_active: product.is_active
      });
      setImagePreview(product.image_url || product.image || null);
    } else {
      setEditingProduct(null);
      setFormData({
        name: '',
        brand: '',
        description: '',
        price: 0,
        stock: 0,
        size_ml: 100,
        gender: 'unisex',
        collection_id: collections?.[0]?.id || null,
        is_active: true
      });
      setImagePreview(null);
    }
    setSelectedImage(null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
    setSelectedImage(null);
    setImagePreview(null);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target as any;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? Number(value) : value
    }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      console.log('FormData state before submission:', formData);
      const data = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (value !== null && value !== undefined && value !== '') {
          // Normalize boolean for FormData
          if (key === 'is_active') {
            data.append(key, value ? '1' : '0');
          } else {
            data.append(key, value.toString());
          }
        }
      });

      if (selectedImage) {
        data.append('image', selectedImage);
      }

      // Debug FormData
      console.log('--- Submitting Product FormData ---');
      for (const [key, value] of (data as any).entries()) {
        console.log(`${key}:`, value);
      }

      if (editingProduct) {
        await updateProduct.mutateAsync({ id: editingProduct.id!, data });
        toast.success('Produit mis à jour avec succès');
      } else {
        await createProduct.mutateAsync(data);
        toast.success('Produit créé avec succès');
      }

      handleCloseModal();
      refetch();
    } catch (error: any) {
      console.error('Submission error:', error.response?.data);
      const errorMsg = error.response?.data?.message || 'Une erreur est survenue';
      const validationErrors = error.response?.data?.errors;
      
      if (validationErrors) {
        const firstError = Object.values(validationErrors)[0] as string[];
        toast.error(`${errorMsg}: ${firstError[0]}`);
      } else {
        toast.error(errorMsg);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!productToDelete) return;
    setIsSubmitting(true);
    try {
      await deleteProduct.mutateAsync(productToDelete.id!);
      toast.success('Produit supprimé avec succès');
      setIsDeleteModalOpen(false);
      setProductToDelete(null);
      refetch();
    } catch (error: any) {
      toast.error('Erreur lors de la suppression');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="flex justify-between items-center">
          <div className="h-10 w-48 bg-slate-100 rounded-sm"></div>
          <div className="h-12 w-40 bg-slate-100 rounded-sm"></div>
        </div>
        <div className="bg-white rounded-sm shadow-sm border border-slate-100 h-[600px]"></div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center py-24 bg-white rounded-sm border border-slate-100 shadow-sm px-4 text-center">
        <h2 className="text-xl font-bold text-slate-900 mb-2">Impossible de charger les produits</h2>
        <p className="text-slate-500 mb-6">Une erreur est survenue lors de la communication avec le serveur.</p>
        <button 
          onClick={() => refetch()}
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
          <h1 className="text-2xl font-bold text-slate-900 mb-1">Produits</h1>
          <p className="text-slate-500 text-sm">Gérez votre catalogue de parfums et décantés.</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="bg-slate-900 text-white px-4 py-2 font-semibold flex items-center gap-2 hover:bg-slate-800 transition-colors rounded-sm text-sm"
        >
          <Plus className="w-4 h-4" />
          Ajouter un parfum
        </button>
      </div>

      {/* Toolbar */}
      <div className="bg-white p-4 rounded-sm shadow-sm border border-slate-100 flex flex-col sm:flex-row gap-4 justify-between items-center">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input 
            type="text" 
            placeholder="Rechercher un produit ou une marque..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 focus:outline-none focus:border-amber-500 rounded-sm transition-all"
          />
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select 
            value={collectionFilter}
            onChange={(e) => setCollectionFilter(e.target.value)}
            className="border border-slate-200 px-3 py-2 text-sm text-slate-600 focus:outline-none focus:border-amber-500 rounded-sm w-full sm:w-auto bg-white transition-all"
          >
            <option value="">Toutes les collections</option>
            {collections?.map((c: any) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-sm shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500 font-medium">
              <tr>
                <th className="px-6 py-4">Produit</th>
                <th className="px-6 py-4">Collection</th>
                <th className="px-6 py-4">Prix</th>
                <th className="px-6 py-4">Stock</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product: Product) => (
                  <tr key={product.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-slate-100 rounded-sm overflow-hidden flex-shrink-0 border border-slate-100">
                          <img 
                            src={product.image_url || product.image || 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=100&q=80'} 
                            alt={product.name} 
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                          />
                        </div>
                        <div>
                          <div className="font-bold text-slate-900 group-hover:text-amber-600 transition-colors">{product.name}</div>
                          <div className="text-slate-500 text-xs uppercase tracking-wider mt-0.5">{product.brand || 'N/A'}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded-sm text-xs font-medium">
                        {product.collection?.name || 'Aucune'}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-semibold text-slate-900">
                      {product.price} DH
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1">
                        <span className={`inline-flex items-center w-fit px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          product.stock > 5 ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' :
                          product.stock > 0 ? 'bg-amber-50 text-amber-600 border border-amber-100' :
                          'bg-rose-50 text-rose-600 border border-rose-100'
                        }`}>
                          {product.stock > 0 ? `${product.stock} en stock` : 'Rupture'}
                        </span>
                        {!product.is_active && (
                          <span className="inline-flex items-center w-fit px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-500 border border-slate-200">
                            Inactif
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => handleOpenModal(product)}
                          className="p-2 hover:bg-amber-50 rounded-sm text-slate-400 hover:text-amber-600 transition-all"
                          title="Modifier"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => {
                            setProductToDelete(product);
                            setIsDeleteModalOpen(true);
                          }}
                          className="p-2 hover:bg-rose-50 rounded-sm text-slate-400 hover:text-rose-600 transition-all"
                          title="Supprimer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-20 text-center">
                    <div className="flex flex-col items-center justify-center">
                      <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                        <Package className="w-8 h-8 text-slate-300" />
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 mb-1">Aucun produit trouvé</h3>
                      <p className="text-slate-500 max-w-xs mx-auto">
                        Nous n'avons trouvé aucun produit correspondant à vos critères de recherche.
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination Controls */}
      {meta.last_page > 1 && (
        <div className="flex items-center justify-between bg-white p-4 rounded-sm shadow-sm border border-slate-100">
          <div className="text-sm text-slate-500">
            Page <span className="font-bold text-slate-900">{meta.current_page}</span> sur <span className="font-bold text-slate-900">{meta.last_page}</span> • Total: <span className="font-bold text-slate-900">{meta.total}</span> produits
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

      {/* CRUD Modal */}
      {/* Modals */}
      <ConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setProductToDelete(null);
        }}
        onConfirm={handleDelete}
        title="Supprimer le produit"
        message={`Êtes-vous sûr de vouloir supprimer "${productToDelete?.name}" ? Cette action est irréversible.`}
        confirmLabel="Supprimer"
        isLoading={isSubmitting}
      />

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-sm shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center sticky top-0 bg-white z-10">
              <h2 className="text-xl font-bold text-slate-900">
                {editingProduct ? 'Modifier le produit' : 'Ajouter un nouveau produit'}
              </h2>
              <button onClick={handleCloseModal} className="text-slate-400 hover:text-slate-600">
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-900 uppercase tracking-widest">Nom du produit *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-slate-200 focus:outline-none focus:border-amber-500 rounded-sm"
                  />
                </div>

                {/* Brand */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-900 uppercase tracking-widest">Marque</label>
                  <input
                    type="text"
                    name="brand"
                    value={formData.brand || ''}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-slate-200 focus:outline-none focus:border-amber-500 rounded-sm"
                  />
                </div>

                {/* Price */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-900 uppercase tracking-widest">Prix (DH) *</label>
                  <input
                    type="number"
                    name="price"
                    required
                    min="0"
                    step="0.01"
                    value={formData.price}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-slate-200 focus:outline-none focus:border-amber-500 rounded-sm"
                  />
                </div>

                {/* Stock */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-900 uppercase tracking-widest">Stock *</label>
                  <input
                    type="number"
                    name="stock"
                    required
                    min="0"
                    value={formData.stock}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-slate-200 focus:outline-none focus:border-amber-500 rounded-sm"
                  />
                </div>

                {/* Collection */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-900 uppercase tracking-widest">Collection</label>
                  <select
                    name="collection_id"
                    value={formData.collection_id || ''}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-slate-200 focus:outline-none focus:border-amber-500 rounded-sm"
                  >
                    <option value="">Sélectionner une collection</option>
                    {collections?.map((c: any) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                {/* Size */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-900 uppercase tracking-widest">Taille (ml)</label>
                  <input
                    type="number"
                    name="size_ml"
                    min="1"
                    value={formData.size_ml}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-slate-200 focus:outline-none focus:border-amber-500 rounded-sm"
                  />
                </div>

                {/* Gender */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-900 uppercase tracking-widest">Genre</label>
                  <select
                    name="gender"
                    value={formData.gender || 'unisex'}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-slate-200 focus:outline-none focus:border-amber-500 rounded-sm"
                  >
                    <option value="unisex">Unisexe</option>
                    <option value="men">Homme</option>
                    <option value="women">Femme</option>
                  </select>
                </div>

                {/* Active */}
                <div className="flex items-center gap-2 pt-8">
                  <input
                    type="checkbox"
                    id="is_active"
                    name="is_active"
                    checked={formData.is_active}
                    onChange={(e) => setFormData(prev => ({ ...prev, is_active: e.target.checked }))}
                    className="w-4 h-4 text-amber-600 focus:ring-amber-500 border-slate-300 rounded"
                  />
                  <label htmlFor="is_active" className="text-sm font-semibold text-slate-700 cursor-pointer">Produit actif</label>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-900 uppercase tracking-widest">Description</label>
                <textarea
                  name="description"
                  rows={3}
                  value={formData.description || ''}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-slate-200 focus:outline-none focus:border-amber-500 rounded-sm resize-none"
                />
              </div>

              {/* Image Upload */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-900 uppercase tracking-widest">Image du produit</label>
                <div className="flex items-start gap-4">
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="w-32 h-32 border-2 border-dashed border-slate-200 rounded-sm flex flex-col items-center justify-center cursor-pointer hover:border-amber-500 hover:bg-amber-50 transition-all overflow-hidden bg-slate-50 group"
                  >
                    {imagePreview ? (
                      <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <>
                        <Upload className="w-8 h-8 text-slate-400 group-hover:text-amber-500 mb-2" />
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest group-hover:text-amber-500 text-center px-2">
                          Choisir
                        </span>
                      </>
                    )}
                  </div>
                  <div className="flex-1 space-y-2">
                    <p className="text-xs text-slate-500">
                      Formats acceptés: JPG, PNG, WEBP. Max 2MB.
                    </p>
                    <button 
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="text-xs font-bold text-amber-600 uppercase tracking-widest hover:text-amber-700"
                    >
                      {imagePreview ? 'Changer l\'image' : 'Sélectionner un fichier'}
                    </button>
                    <input
                      type="file"
                      ref={fileInputRef}
                      className="hidden"
                      accept="image/*"
                      onChange={handleImageChange}
                    />
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-6 py-2 text-sm font-bold text-slate-600 uppercase tracking-widest hover:text-slate-900"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-slate-900 text-white px-8 py-2 font-bold uppercase tracking-widest text-xs rounded-sm hover:bg-slate-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  {editingProduct ? 'Enregistrer' : 'Créer le produit'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-sm shadow-xl w-full max-w-md p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-4">Supprimer le produit ?</h2>
            <p className="text-slate-500 mb-8 text-sm">
              Êtes-vous sûr de vouloir supprimer <strong>{productToDelete?.name}</strong> ? Cette action est irréversible.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setIsDeleteModalOpen(false)}
                className="px-6 py-2 text-sm font-bold text-slate-600 uppercase tracking-widest hover:text-slate-900"
              >
                Annuler
              </button>
              <button
                onClick={handleDelete}
                disabled={isSubmitting}
                className="bg-rose-600 text-white px-8 py-2 font-bold uppercase tracking-widest text-xs rounded-sm hover:bg-rose-700 transition-colors disabled:opacity-50 flex items-center gap-2"
              >
                {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                Supprimer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
