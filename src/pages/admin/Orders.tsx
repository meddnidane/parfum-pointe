import React, { useState } from 'react';
import { Search, Download, Eye, Clock, CheckCircle2, Truck, XCircle, Package, ShoppingBag, X, Mail, Phone, MapPin, User } from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { orderService, type OrderItem } from '../../services/orderService';
import { format } from 'date-fns';
import { toast } from 'sonner';
import { fr } from 'date-fns/locale';

export default function Orders() {
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedOrderId, setSelectedOrderId] = useState<number | string | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<string>('');
  const perPage = 10;

  const queryClient = useQueryClient();

  const { data: ordersData, isLoading } = useQuery({
    queryKey: ['admin-orders', { page: currentPage, per_page: perPage, status: statusFilter === 'all' ? undefined : statusFilter, search: searchQuery }],
    queryFn: () => orderService.getAllOrders({ 
      page: currentPage, 
      per_page: perPage, 
      status: statusFilter === 'all' ? undefined : statusFilter,
      search: searchQuery
    }),
  });

  const orders = Array.isArray(ordersData) ? ordersData : ordersData?.data ?? [];
  const meta = ordersData?.meta || { current_page: 1, last_page: 1, total: 0 };

  const { data: orderDetailsData, isLoading: isLoadingOrder, error: orderError } = useQuery({
    queryKey: ['admin-order', selectedOrderId],
    queryFn: () => selectedOrderId ? orderService.getOrderById(selectedOrderId) : null,
    enabled: !!selectedOrderId,
  });

  const orderDetails = orderDetailsData?.order;

  // Reset to page 1 when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [statusFilter, searchQuery]);

  React.useEffect(() => {
    if (orderDetails) {
      setSelectedStatus(orderDetails.status);
    }
  }, [orderDetails]);

  const updateStatusMutation = useMutation({
    mutationFn: ({ id, status }: { id: number | string, status: string }) => 
      orderService.updateOrderStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-orders'] });
      if (selectedOrderId) {
        queryClient.invalidateQueries({ queryKey: ['admin-order', selectedOrderId] });
      }
      toast.success('Statut de la commande mis à jour');
    },
    onError: () => {
      toast.error('Erreur lors de la mise à jour du statut');
    }
  });

  const handleStatusChange = (id: number | string, status: string) => {
    updateStatusMutation.mutate({ id, status });
  };

  const getStatusInfo = (status: string) => {
    switch(status) {
      case 'paid':
        return { label: 'Payée', statusColor: 'bg-emerald-100 text-emerald-800', icon: CheckCircle2 };
      case 'pending':
        return { label: 'En attente', statusColor: 'bg-amber-100 text-amber-800', icon: Clock };
      case 'shipped':
        return { label: 'Expédiée', statusColor: 'bg-blue-100 text-blue-800', icon: Truck };
      case 'delivered':
        return { label: 'Livrée', statusColor: 'bg-indigo-100 text-indigo-800', icon: Package };
      case 'cancelled':
        return { label: 'Annulée', statusColor: 'bg-rose-100 text-rose-800', icon: XCircle };
      default:
        return { label: status, statusColor: 'bg-slate-100 text-slate-800', icon: Clock };
    }
  };

  const filteredOrders = (orders || []).filter((order: any) => {
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    const matchesSearch = 
      order.order_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (order.user?.name || order.guest_name || '').toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesStatus && matchesSearch;
  });

  const exportOrdersToCSV = () => {
    if (filteredOrders.length === 0) {
      toast.warning('Aucune commande à exporter');
      return;
    }

    const escapeCSV = (value: any) => {
      if (value === null || value === undefined) return '';
      const stringValue = String(value);
      if (stringValue.includes(',') || stringValue.includes('"') || stringValue.includes('\n')) {
        return `"${stringValue.replace(/"/g, '""')}"`;
      }
      return stringValue;
    };

    const headers = [
      'Numéro de commande',
      'Nom du client',
      'Email du client',
      'Total (DH)',
      'Statut',
      'Date de création',
      'Articles'
    ];

    const rows = filteredOrders.map((order: any) => {
      const customerName = order.user?.name || order.guest_name || 'Client Invité';
      const customerEmail = order.user?.email || order.guest_email || '';
      const statusInfo = getStatusInfo(order.status);
      const createdAt = order.created_at ? format(new Date(order.created_at), 'dd/MM/yyyy HH:mm', { locale: fr }) : '';
      
      const itemsSummary = (order.items || [])
        .map((item: any) => `${item.quantity}x ${item.product_name || item.product?.name || 'Article'}`)
        .join('; ');

      return [
        escapeCSV(order.order_number),
        escapeCSV(customerName),
        escapeCSV(customerEmail),
        escapeCSV(order.total_amount),
        escapeCSV(statusInfo.label),
        escapeCSV(createdAt),
        escapeCSV(itemsSummary)
      ];
    });

    const csvContent = [headers.join(','), ...rows.map((row: string[]) => row.join(','))].join('\n');
    const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const today = format(new Date(), 'yyyy-MM-dd');
    link.setAttribute('href', url);
    link.setAttribute('download', `orders-export-${today}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    toast.success('Export CSV téléchargé avec succès');
  };

  const handleUpdateStatusFromModal = () => {
    if (selectedOrderId && selectedStatus) {
      updateStatusMutation.mutate({ id: selectedOrderId, status: selectedStatus });
    }
  };

  // Close modal on escape key
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedOrderId(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  if (isLoading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="flex justify-between items-center">
          <div className="h-10 w-48 bg-slate-100 rounded-sm"></div>
          <div className="h-10 w-32 bg-slate-100 rounded-sm"></div>
        </div>
        <div className="bg-white p-4 rounded-sm shadow-sm border border-slate-100 flex justify-between items-center">
          <div className="h-10 w-96 bg-slate-50 rounded-sm"></div>
          <div className="h-10 w-40 bg-slate-50 rounded-sm"></div>
        </div>
        <div className="bg-white rounded-sm shadow-sm border border-slate-100 overflow-hidden">
          <div className="h-12 bg-slate-50 border-b border-slate-100"></div>
          {[1, 2, 3, 4, 5].map(i => (
            <div key={i} className="h-20 border-b border-slate-100 flex items-center px-6 gap-4">
              <div className="h-8 w-24 bg-slate-50 rounded-sm"></div>
              <div className="h-8 w-48 bg-slate-50 rounded-sm"></div>
              <div className="h-8 w-24 bg-slate-50 rounded-sm"></div>
              <div className="flex-1"></div>
              <div className="h-8 w-32 bg-slate-50 rounded-full"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-10 pb-20">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6">
        <div>
          <h1 className="text-4xl font-bold text-luxury-black mb-2 font-serif">Commandes</h1>
          <p className="text-slate-500 text-sm font-medium">Gestion du carnet de commandes Maison Parfume Pointe.</p>
        </div>
        <button onClick={exportOrdersToCSV} className="luxury-button flex items-center gap-3 !py-3">
          <Download className="w-4 h-4" />
          Exporter CSV
        </button>
      </div>

      {/* Toolbar */}
      <div className="bg-white p-6 shadow-sm border border-slate-100">
        <div className="flex flex-col lg:flex-row gap-6 items-stretch lg:items-center justify-between">
          <div className="relative flex-1 max-w-xl group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 group-focus-within:text-gold transition-colors" />
            <input 
              type="text" 
              placeholder="Rechercher un numéro de commande ou un client..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="luxury-input !pl-12 !py-3 shadow-sm"
            />
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Statut</span>
              <select 
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-transparent font-bold text-[11px] text-luxury-black uppercase tracking-widest focus:outline-none cursor-pointer border-b border-luxury-black/10 pb-1 hover:border-gold transition-colors"
              >
                <option value="all">Tous les statuts</option>
                <option value="pending">En attente</option>
                <option value="paid">Payée</option>
                <option value="shipped">Expédiée</option>
                <option value="delivered">Livrée</option>
                <option value="cancelled">Annulée</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white shadow-xl border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Commande</th>
                <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Client</th>
                <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 text-center">Articles</th>
                <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Total</th>
                <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Statut</th>
                <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredOrders.length > 0 ? (
                filteredOrders.map((order: any) => {
                  const statusInfo = getStatusInfo(order.status);
                   const Icon = statusInfo.icon;
                   const statusColor = statusInfo.statusColor;
                   
                   return (
                     <tr key={order.id} className="hover:bg-luxury-cream/30 transition-colors group">
                       <td className="px-8 py-6">
                         <div className="font-bold text-luxury-black group-hover:text-gold transition-colors mb-1 uppercase tracking-wider">{order.order_number}</div>
                         <div className="text-slate-400 text-[9px] uppercase tracking-widest font-bold">
                           {format(new Date(order.created_at), 'dd MMM yyyy • HH:mm', { locale: fr })}
                         </div>
                       </td>
                       <td className="px-8 py-6">
                         <div className="text-luxury-black font-bold text-sm mb-1">{order.user?.name || order.guest_name || 'Client Invité'}</div>
                         <div className="text-slate-400 text-xs">{order.user?.email || order.guest_email || 'Email non renseigné'}</div>
                       </td>
                       <td className="px-8 py-6">
                         <div className="flex justify-center -space-x-3 overflow-hidden">
                           {order.items?.slice(0, 3).map((item: any, idx: number) => (
                             <div key={idx} className="inline-block h-10 w-10 rounded-full ring-4 ring-white bg-slate-100 overflow-hidden shadow-sm">
                               <img src={item.product?.image_url || 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=50&q=50'} alt="" className="h-full w-full object-cover" />
                             </div>
                           ))}
                           {(order.items?.length || 0) > 3 && (
                             <div className="flex items-center justify-center h-10 w-10 rounded-full ring-4 ring-white bg-luxury-black text-[9px] font-bold text-white shadow-sm">
                               +{(order.items?.length || 0) - 3}
                             </div>
                           )}
                         </div>
                       </td>
                       <td className="px-8 py-6 font-bold text-luxury-black text-base">
                         {order.total_amount} DH
                       </td>
                       <td className="px-8 py-6">
                         <div className="relative inline-block w-full min-w-[160px]">
                           <select
                             value={order.status}
                             onChange={(e) => handleStatusChange(order.id, e.target.value)}
                             disabled={updateStatusMutation.isPending}
                             className={`w-full text-[9px] font-bold uppercase tracking-[0.2em] px-4 py-2 border-2 border-transparent focus:border-gold cursor-pointer transition-all appearance-none text-center ${statusColor.replace('bg-', 'bg-opacity-10 bg-')}`}
                           >
                             <option value="pending">En attente</option>
                             <option value="paid">Payée</option>
                             <option value="shipped">Expédiée</option>
                             <option value="delivered">Livrée</option>
                             <option value="cancelled">Annulée</option>
                           </select>
                           <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none opacity-40">
                             <Icon className="w-3 h-3" />
                           </div>
                         </div>
                       </td>
                       <td className="px-8 py-6 text-right">
                         <button 
                           onClick={() => setSelectedOrderId(order.id)}
                           className="w-10 h-10 flex items-center justify-center ml-auto bg-slate-50 text-slate-400 hover:bg-luxury-black hover:text-white transition-all shadow-sm"
                         >
                           <Eye className="w-4 h-4" />
                         </button>
                       </td>
                     </tr>
                   );
                })
              ) : (
                <tr>
                  <td colSpan={7} className="px-8 py-32 text-center">
                    <div className="flex flex-col items-center justify-center max-w-xs mx-auto">
                      <div className="w-20 h-20 bg-luxury-cream flex items-center justify-center mb-8 relative">
                        <ShoppingBag className="w-10 h-10 text-slate-300" strokeWidth={1} />
                        <div className="absolute inset-0 border border-gold/20 scale-125" />
                      </div>
                      <h3 className="text-xl font-bold text-luxury-black mb-3 font-serif uppercase tracking-wider">Aucune commande</h3>
                      <p className="text-slate-500 text-sm leading-relaxed">
                        Votre carnet de commandes est actuellement vide pour ces critères.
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
        <div className="flex items-center justify-between bg-white p-6 border border-slate-100 shadow-sm">
          <div className="text-sm text-slate-500">
            Page <span className="font-bold text-luxury-black">{meta.current_page}</span> sur <span className="font-bold text-luxury-black">{meta.last_page}</span> • Total: <span className="font-bold text-luxury-black">{meta.total}</span> commandes
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(Math.max(1, meta.current_page - 1))}
              disabled={meta.current_page === 1}
              className="px-6 py-2.5 text-sm font-bold uppercase tracking-widest text-luxury-black border-2 border-slate-100 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              Précédent
            </button>
            {Array.from({ length: Math.min(5, meta.last_page) }, (_, i) => {
              const page = i + 1;
              return (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-12 h-12 text-sm font-bold uppercase tracking-widest transition-all ${
                  meta.current_page === page
                    ? 'bg-luxury-black text-white border-2 border-luxury-black'
                    : 'text-luxury-black border-2 border-slate-100 hover:bg-slate-50'
                }`}
                >
                  {page}
                </button>
              );
            })}
            <button
              onClick={() => setCurrentPage(Math.min(meta.last_page, meta.current_page + 1))}
              disabled={meta.current_page === meta.last_page}
              className="px-6 py-2.5 text-sm font-bold uppercase tracking-widest text-luxury-black border-2 border-slate-100 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              Suivant
            </button>
          </div>
        </div>
      )}

      {/* Order Details Modal */}
      {selectedOrderId && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm" 
            onClick={() => setSelectedOrderId(null)}
          />
          
          {/* Modal Content */}
          <div className="relative w-full sm:max-w-3xl max-h-[90vh] bg-white shadow-2xl overflow-y-auto sm:rounded-sm">
            <div className="p-6 sm:p-10 border-b border-slate-100">
              <div className="flex justify-between items-start gap-6">
                <div>
                  <h2 className="text-3xl font-bold text-luxury-black mb-2 font-serif">Détails de la commande</h2>
                  <p className="text-slate-500 text-sm font-medium">Visualisez les informations complètes de la commande.</p>
                </div>
                <button 
                  onClick={() => setSelectedOrderId(null)}
                  className="w-10 h-10 flex items-center justify-center bg-slate-50 text-slate-400 hover:bg-luxury-black hover:text-white transition-all shadow-sm"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-10 space-y-10">
              {isLoadingOrder ? (
                <div className="animate-pulse space-y-6">
                  <div className="h-24 bg-slate-50 rounded-sm" />
                  <div className="h-32 bg-slate-50 rounded-sm" />
                  <div className="h-48 bg-slate-50 rounded-sm" />
                  <div className="h-40 bg-slate-50 rounded-sm" />
                </div>
              ) : orderError ? (
                <div className="text-center py-10">
                  <p className="text-rose-500">Erreur lors du chargement des détails de la commande.</p>
                </div>
              ) : orderDetails ? (
                <>
                  {/* Section 1: Order Header */}
                  <div className="space-y-4">
                    <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Récapitulatif</h3>
                    <div className="bg-luxury-cream/30 p-6 border border-gold/10">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <div className="text-2xl font-bold text-luxury-black mb-1">{orderDetails.order_number}</div>
                          <div className="text-slate-500 text-sm">
                            {format(new Date(orderDetails.created_at), 'dd MMM yyyy • HH:mm', { locale: fr })}
                          </div>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                          <div className={`text-[10px] font-bold uppercase tracking-[0.2em] px-4 py-2 ${getStatusInfo(orderDetails.status).statusColor}`}>
                            {getStatusInfo(orderDetails.status).label}
                          </div>
                          <div className="text-xl font-bold text-luxury-black">
                            {orderDetails.total_amount} DH
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Section 2: Client Info */}
                  <div className="space-y-4">
                    <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Client</h3>
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="flex items-start gap-4">
                          <User className="w-5 h-5 text-gold mt-0.5" />
                          <div>
                            <div className="text-sm font-bold text-luxury-black">{orderDetails.user?.name || orderDetails.guest_name || 'Client Invité'}</div>
                            <div className="text-xs text-slate-500">Nom complet</div>
                          </div>
                        </div>
                        <div className="flex items-start gap-4">
                          <Mail className="w-5 h-5 text-gold mt-0.5" />
                          <div>
                            <div className="text-sm font-bold text-luxury-black">{orderDetails.user?.email || orderDetails.guest_email || '—'}</div>
                            <div className="text-xs text-slate-500">Email</div>
                          </div>
                        </div>
                        <div className="flex items-start gap-4">
                          <Phone className="w-5 h-5 text-gold mt-0.5" />
                          <div>
                            <div className="text-sm font-bold text-luxury-black">{orderDetails.guest_phone || '—'}</div>
                            <div className="text-xs text-slate-500">Téléphone</div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-slate-50 p-6">
                        <div className="flex items-start gap-4">
                          <MapPin className="w-5 h-5 text-gold mt-0.5" />
                          <div>
                            <div className="text-sm font-bold text-luxury-black mb-1">Adresse de livraison</div>
                            {orderDetails.shipping_address && (
                              <div className="text-sm text-slate-600 leading-relaxed">
                                {typeof orderDetails.shipping_address === 'object' ? (
                                  <>
                                    {orderDetails.shipping_address.address_line_1 && <div>{orderDetails.shipping_address.address_line_1}</div>}
                                    {orderDetails.shipping_address.city && <div>{orderDetails.shipping_address.city}</div>}
                                  </>
                                ) : (
                                  <div>{String(orderDetails.shipping_address)}</div>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Section 3: Products */}
                  <div className="space-y-4">
                    <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Articles</h3>
                    <div className="space-y-4">
                      {(orderDetails.items || []).map((item: OrderItem) => (
                        <div key={item.id} className="flex items-center gap-4 p-4 border border-slate-100">
                          <img 
                            src={item.product?.image_url || 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=100&q=50'} 
                            alt={item.product_name}
                            className="w-16 h-16 object-cover"
                          />
                          <div className="flex-1">
                            <div className="text-sm font-bold text-luxury-black">{item.product_name || item.product?.name}</div>
                            <div className="text-xs text-slate-500">
                              Qty: {item.quantity} × {item.unit_price} DH
                            </div>
                          </div>
                          <div className="text-sm font-bold text-luxury-black">
                            {item.total_price} DH
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Section 4: Order Summary */}
                  <div className="space-y-4">
                    <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Montants</h3>
                    <div className="bg-slate-50 p-6 space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-500">Sous-total</span>
                        <span className="font-bold text-luxury-black">
                          {(orderDetails.total_amount || 0) - (orderDetails.shipping_amount || 0) + (orderDetails.discount_amount || 0)} DH
                        </span>
                      </div>
                      {orderDetails.discount_amount > 0 && (
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-500">Remise {orderDetails.coupon_code && `(${orderDetails.coupon_code})`}</span>
                          <span className="font-bold text-emerald-600">-{orderDetails.discount_amount} DH</span>
                        </div>
                      )}
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-500">Livraison</span>
                        <span className="font-bold text-luxury-black">{orderDetails.shipping_amount || 0} DH</span>
                      </div>
                      <div className="pt-4 border-t border-slate-200 flex justify-between">
                        <span className="text-sm font-bold uppercase tracking-wider text-slate-400">Total</span>
                        <span className="text-xl font-bold text-luxury-black">{orderDetails.total_amount} DH</span>
                      </div>
                    </div>
                  </div>

                  {/* Section 5: Admin Actions */}
                  <div className="pt-6 border-t border-slate-100">
                    <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between">
                      <div className="flex items-center gap-4 flex-1">
                        <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Mettre à jour le statut</div>
                        <select 
                          value={selectedStatus}
                          onChange={(e) => setSelectedStatus(e.target.value)}
                          className="luxury-input !py-2 flex-1 max-w-xs"
                        >
                          <option value="pending">En attente</option>
                          <option value="paid">Payée</option>
                          <option value="shipped">Expédiée</option>
                          <option value="delivered">Livrée</option>
                          <option value="cancelled">Annulée</option>
                        </select>
                      </div>
                      <div className="flex gap-3">
                        <button 
                          onClick={() => setSelectedOrderId(null)}
                          className="luxury-button !py-3 !bg-white !text-luxury-black !border !border-slate-200 hover:!bg-slate-50"
                        >
                          Fermer
                        </button>
                        <button 
                          onClick={handleUpdateStatusFromModal}
                          disabled={updateStatusMutation.isPending}
                          className="luxury-button !py-3"
                        >
                          {updateStatusMutation.isPending ? 'Mise à jour...' : 'Mettre à jour'}
                        </button>
                      </div>
                    </div>
                  </div>
                </>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
