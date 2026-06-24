import { useParams, Link } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, Package, Truck, CreditCard, RefreshCw } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { orderService } from '../services/orderService';

export default function OrderDetails() {
  const { id } = useParams({ from: '/compte/commandes/$id' });
  const { addItem } = useCartStore();

  const { data: order, isLoading, isError } = useQuery({
    queryKey: ['order', id],
    queryFn: () => orderService.getUserOrder(id as string),
    enabled: !!id,
  });

  if (isLoading) {
    return <div className="min-h-[60vh] flex justify-center items-center"><div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div></div>;
  }

  if (isError || !order) {
    return <div className="min-h-[60vh] flex flex-col justify-center items-center"><p className="text-rose-600 mb-4">Commande introuvable.</p><Link to="/compte" className="text-amber-600 hover:underline">Retour au compte</Link></div>;
  }

  const handleReorder = () => {
    order.items.forEach((item: any) => {
      addItem({
        productId: item.product_id,
        name: item.product_name,
        brand: 'Parfume Pointe', // Fallback
        price: Number(item.unit_price),
        image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=500&q=80',
        stock: 10
      }, item.quantity);
    });
    alert('Articles ajoutés au panier !');
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/compte" className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-amber-600 mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" /> Retour aux commandes
        </Link>

        <div className="bg-white rounded-sm shadow-sm overflow-hidden mb-6">
          <div className="p-6 md:p-8 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>
                Commande {order.order_number}
              </h1>
              <p className="text-sm text-slate-500">Effectuée le {new Date(order.created_at).toLocaleDateString('fr-FR')} à {new Date(order.created_at).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}</p>
            </div>
            <button 
              onClick={handleReorder}
              className="flex items-center justify-center gap-2 border border-slate-900 text-slate-900 px-4 py-2 text-xs font-bold uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-colors"
            >
              <RefreshCw className="w-4 h-4" /> Recommander
            </button>
          </div>

          <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 uppercase tracking-widest mb-4">
                <Truck className="w-4 h-4" /> Livraison
              </h3>
              <p className="text-sm text-slate-600">{order.guest_name}</p>
              <p className="text-sm text-slate-600">{order.shipping_address.address_line_1}</p>
              <p className="text-sm text-slate-600">{order.shipping_address.city}</p>
              <p className="text-sm text-slate-600 mt-2 font-medium">{order.guest_phone}</p>
            </div>
            
            <div>
              <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 uppercase tracking-widest mb-4">
                <CreditCard className="w-4 h-4" /> Paiement
              </h3>
              <p className="text-sm text-slate-600 uppercase">
                {order.payment_method === 'cmi' ? 'Carte Bancaire (CMI)' : order.payment_method.replace('_', ' ')}
              </p>
            </div>

            <div>
              <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 uppercase tracking-widest mb-4">
                <Package className="w-4 h-4" /> Statut
              </h3>
              <p className="text-sm font-semibold capitalize text-slate-900 mb-1">{order.status}</p>
              <p className="text-xs text-slate-500">N° Suivi: Non disponible</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-sm shadow-sm overflow-hidden">
          <div className="p-6 md:p-8">
            <h2 className="text-lg font-bold text-slate-900 mb-6">Articles commandés</h2>
            
            <div className="space-y-4 mb-8">
              {order.items.map((item: any) => (
                <div key={item.id} className="flex justify-between items-center py-4 border-b border-slate-100 last:border-0 last:pb-0">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-slate-50 rounded-sm overflow-hidden flex-shrink-0">
                      {/* Image placeholder */}
                      <img src="https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=500&q=80" alt={item.product_name} className="w-full h-full object-cover opacity-80" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 text-sm">{item.product_name}</p>
                      <p className="text-slate-500 text-xs mt-1">Qté: {item.quantity} x {item.unit_price} DH</p>
                    </div>
                  </div>
                  <span className="font-bold text-slate-900">{item.total_price} DH</span>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-100 pt-6 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Sous-total</span>
                <span className="font-medium text-slate-900">{order.total_amount - order.shipping_amount + order.discount_amount} DH</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Livraison</span>
                <span className="font-medium text-slate-900">{order.shipping_amount > 0 ? `${order.shipping_amount} DH` : 'Gratuite'}</span>
              </div>
              {order.discount_amount > 0 && (
                <div className="flex justify-between text-emerald-600">
                  <span>Réduction</span>
                  <span>-{order.discount_amount} DH</span>
                </div>
              )}
              <div className="flex justify-between items-center pt-4 border-t border-slate-100 mt-4">
                <span className="font-bold text-slate-900 uppercase tracking-widest">Total Payé</span>
                <span className="text-2xl font-bold text-amber-600">{order.total_amount} DH</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
