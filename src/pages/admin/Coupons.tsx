import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Search, Percent, DollarSign, Calendar, CheckCircle2, XCircle, AlertCircle, Tag } from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getAdminCoupons, createAdminCoupon, updateAdminCoupon, deleteAdminCoupon } from '../../services/adminService';
import { toast } from 'sonner';
import ConfirmationModal from '../../components/shared/ConfirmationModal';

interface Coupon {
  id: string;
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  min_order_amount: number | null;
  max_discount_amount: number | null;
  usage_limit: number | null;
  used_count: number;
  starts_at: string | null;
  expires_at: string | null;
  is_active: boolean;
  created_at: string;
}

export default function Coupons() {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState<Coupon | null>(null);
  const [couponToDelete, setCouponToDelete] = useState<Coupon | null>(null);
  const [formData, setFormData] = useState({
    code: '',
    type: 'percentage' as 'percentage' | 'fixed',
    value: '',
    min_order_amount: '',
    max_discount_amount: '',
    usage_limit: '',
    starts_at: '',
    expires_at: '',
    is_active: true,
  });

  const queryClient = useQueryClient();
  const perPage = 10;

  const { data: couponsData, isLoading, isError } = useQuery({
    queryKey: ['adminCoupons', { page: currentPage, per_page: perPage, search: searchQuery }],
    queryFn: () => getAdminCoupons({ page: currentPage, per_page: perPage, search: searchQuery }),
  });

  const coupons = couponsData?.data || [];
  const meta = couponsData?.meta || { current_page: 1, last_page: 1, total: 0 };

  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  const createMutation = useMutation({
    mutationFn: createAdminCoupon,
    onSuccess: () => {
      toast.success('Coupon créé avec succès');
      setIsModalOpen(false);
      resetForm();
      queryClient.invalidateQueries({ queryKey: ['adminCoupons'] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Erreur lors de la création');
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => updateAdminCoupon(id, data),
    onSuccess: () => {
      toast.success('Coupon mis à jour avec succès');
      setIsModalOpen(false);
      resetForm();
      queryClient.invalidateQueries({ queryKey: ['adminCoupons'] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Erreur lors de la mise à jour');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteAdminCoupon,
    onSuccess: () => {
      toast.success('Coupon supprimé avec succès');
      setIsDeleteModalOpen(false);
      setCouponToDelete(null);
      queryClient.invalidateQueries({ queryKey: ['adminCoupons'] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || 'Erreur lors de la suppression');
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...formData,
      value: parseFloat(formData.value) || 0,
      min_order_amount: formData.min_order_amount ? parseFloat(formData.min_order_amount) : null,
      max_discount_amount: formData.max_discount_amount ? parseFloat(formData.max_discount_amount) : null,
      usage_limit: formData.usage_limit ? parseInt(formData.usage_limit) : null,
      starts_at: formData.starts_at || null,
      expires_at: formData.expires_at || null,
    };
    
    if (editingCoupon) {
      updateMutation.mutate({ id: editingCoupon.id, data: payload });
    } else {
      createMutation.mutate(payload);
    }
  };

  const handleEdit = (coupon: Coupon) => {
    setEditingCoupon(coupon);
    setFormData({
      code: coupon.code,
      type: coupon.type,
      value: coupon.value.toString(),
      min_order_amount: coupon.min_order_amount?.toString() || '',
      max_discount_amount: coupon.max_discount_amount?.toString() || '',
      usage_limit: coupon.usage_limit?.toString() || '',
      starts_at: coupon.starts_at ? coupon.starts_at.slice(0, 16) : '',
      expires_at: coupon.expires_at ? coupon.expires_at.slice(0, 16) : '',
      is_active: coupon.is_active,
    });
    setIsModalOpen(true);
  };

  const handleDelete = (coupon: Coupon) => {
    setCouponToDelete(coupon);
    setIsDeleteModalOpen(true);
  };

  const resetForm = () => {
    setEditingCoupon(null);
    setFormData({
      code: '',
      type: 'percentage',
      value: '',
      min_order_amount: '',
      max_discount_amount: '',
      usage_limit: '',
      starts_at: '',
      expires_at: '',
      is_active: true,
    });
  };

  if (isLoading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-10 w-64 bg-slate-100 rounded-sm"></div>
        <div className="h-12 bg-slate-50 rounded-sm"></div>
        <div className="bg-white h-96 rounded-sm shadow-sm border border-slate-100"></div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center py-24 bg-white rounded-sm border border-slate-100 shadow-sm px-4 text-center">
        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
          <AlertCircle className="w-8 h-8 text-slate-300" />
        </div>
        <h2 className="text-xl font-bold text-slate-900 mb-2">Impossible de charger les coupons</h2>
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
          <h1 className="text-2xl font-bold text-slate-900 mb-1">Coupons</h1>
          <p className="text-slate-500 text-sm">Gérez vos codes promo.</p>
        </div>
        <button 
          onClick={() => { resetForm(); setIsModalOpen(true); }}
          className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 font-semibold hover:bg-slate-800 transition-colors rounded-sm text-sm"
        >
          <Plus className="w-4 h-4" />
          Ajouter un coupon
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-sm shadow-sm border border-slate-100">
        <div className="flex items-center gap-2">
          <Search className="w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Rechercher un coupon..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-sm text-slate-600 border-none focus:ring-0 bg-transparent"
          />
        </div>
      </div>

      {/* Coupons Table */}
      <div className="bg-white rounded-sm shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-100">
              <tr>
                <th className="px-6 py-4">Code</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Valeur</th>
                <th className="px-6 py-4">Utilisation</th>
                <th className="px-6 py-4">Validité</th>
                <th className="px-6 py-4">Statut</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {coupons.length > 0 ? coupons.map((coupon: Coupon) => (
                <tr key={coupon.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-2 bg-slate-100 text-slate-900 px-3 py-1 rounded-sm font-mono font-bold">
                      <Tag className="w-3 h-3" />
                      {coupon.code}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm text-xs font-medium ${
                      coupon.type === 'percentage' 
                        ? 'bg-amber-50 text-amber-700' 
                        : 'bg-blue-50 text-blue-700'
                    }`}>
                      {coupon.type === 'percentage' ? <Percent className="w-3 h-3" /> : <DollarSign className="w-3 h-3" />}
                      {coupon.type === 'percentage' ? 'Pourcentage' : 'Fixe'}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-medium text-slate-900">
                    {coupon.type === 'percentage' 
                      ? `${coupon.value}%` 
                      : `${coupon.value.toLocaleString()} DH`
                    }
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-slate-900 font-medium">
                      {coupon.used_count}
                      {coupon.usage_limit ? ` / ${coupon.usage_limit}` : ''}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-600">
                    {coupon.expires_at ? (
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(coupon.expires_at).toLocaleDateString('fr-FR')}
                      </span>
                    ) : (
                      <span className="text-slate-400">Illimité</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    {coupon.is_active ? (
                      <span className="flex items-center gap-1 bg-emerald-50 text-emerald-700 text-xs px-2.5 py-1 rounded-sm font-medium">
                        <CheckCircle2 className="w-3 h-3" />
                        Active
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 bg-rose-50 text-rose-700 text-xs px-2.5 py-1 rounded-sm font-medium">
                        <XCircle className="w-3 h-3" />
                        Inactive
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleEdit(coupon)}
                        className="text-slate-600 hover:text-slate-900 p-1.5 transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(coupon)}
                        className="text-rose-600 hover:text-rose-700 p-1.5 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-slate-500">
                    <div className="flex flex-col items-center justify-center">
                      <Tag className="w-10 h-10 text-slate-300 mb-3" />
                      <p className="font-medium">Aucun coupon trouvé</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {meta.last_page > 1 && (
          <div className="flex items-center justify-between p-4 border-t border-slate-100">
            <div className="text-sm text-slate-500">
              Page <span className="font-bold text-slate-900">{meta.current_page}</span> sur <span className="font-bold text-slate-900">{meta.last_page}</span> • Total: <span className="font-bold text-slate-900">{meta.total}</span> coupons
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
      </div>

      {/* Create/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-sm shadow-2xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-100">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-900">
                  {editingCoupon ? 'Modifier le coupon' : 'Nouveau coupon'}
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-slate-900 mb-1.5">Code *</label>
                  <input
                    type="text"
                    required
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-sm focus:outline-none focus:border-slate-400 font-mono"
                    placeholder="EX: SUMMER2024"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-900 mb-1.5">Type *</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value as 'percentage' | 'fixed' })}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-sm focus:outline-none focus:border-slate-400"
                  >
                    <option value="percentage">Pourcentage (%)</option>
                    <option value="fixed">Montant fixe (DH)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-900 mb-1.5">Valeur *</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    required
                    value={formData.value}
                    onChange={(e) => setFormData({ ...formData, value: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-sm focus:outline-none focus:border-slate-400"
                    placeholder="10"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-900 mb-1.5">Montant minimum de commande</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={formData.min_order_amount}
                    onChange={(e) => setFormData({ ...formData, min_order_amount: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-sm focus:outline-none focus:border-slate-400"
                    placeholder="500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-900 mb-1.5">Remise maximale</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={formData.max_discount_amount}
                    onChange={(e) => setFormData({ ...formData, max_discount_amount: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-sm focus:outline-none focus:border-slate-400"
                    placeholder="200"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-900 mb-1.5">Limite d'utilisation</label>
                  <input
                    type="number"
                    min="0"
                    value={formData.usage_limit}
                    onChange={(e) => setFormData({ ...formData, usage_limit: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-sm focus:outline-none focus:border-slate-400"
                    placeholder="100"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-900 mb-1.5">Début de validité</label>
                  <input
                    type="datetime-local"
                    value={formData.starts_at}
                    onChange={(e) => setFormData({ ...formData, starts_at: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-sm focus:outline-none focus:border-slate-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-900 mb-1.5">Fin de validité</label>
                  <input
                    type="datetime-local"
                    value={formData.expires_at}
                    onChange={(e) => setFormData({ ...formData, expires_at: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-sm focus:outline-none focus:border-slate-400"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="is_active"
                  checked={formData.is_active}
                  onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                  className="w-4 h-4 text-slate-900 rounded-sm"
                />
                <label htmlFor="is_active" className="text-sm font-medium text-slate-900">Coupon actif</label>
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
        onConfirm={() => couponToDelete && deleteMutation.mutate(couponToDelete.id)}
        title="Supprimer le coupon"
        message={`Êtes-vous sûr de vouloir supprimer le coupon "${couponToDelete?.code}" ? Cette action est irréversible.`}
        confirmLabel="Supprimer"
        isLoading={deleteMutation.isPending}
        variant="danger"
      />
    </div>
  );
}
