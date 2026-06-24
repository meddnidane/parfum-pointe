import { useState } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { api } from '../lib/api';
import { Link, useNavigate } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';
import { Package, User, MapPin, Heart, LogOut, ChevronRight } from 'lucide-react';
import { orderService } from '../services/orderService';

export default function Account() {
  const { user, logout, updateUser } = useAuthStore();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profile');

  const { data: currentUser, isLoading: userLoading } = useQuery({
    queryKey: ['current-user'],
    queryFn: async () => {
      const res = await api.get('/user');
      const fetchedUser = res.data;
      updateUser(fetchedUser);
      return fetchedUser;
    },
  });

  const { data: orders, isLoading: ordersLoading } = useQuery({
    queryKey: ['user-orders'],
    queryFn: orderService.getUserOrders,
  });

  const handleLogout = async () => {
    try {
      await api.post('/auth/logout');
    } catch (e) {
      console.error(e);
    } finally {
      logout();
      navigate({ to: '/connexion' });
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending': return <span className="bg-amber-100 text-amber-800 px-2 py-1 text-[10px] font-bold uppercase tracking-widest rounded-sm">En attente</span>;
      case 'paid': return <span className="bg-emerald-100 text-emerald-800 px-2 py-1 text-[10px] font-bold uppercase tracking-widest rounded-sm">Payée</span>;
      case 'shipped': return <span className="bg-blue-100 text-blue-800 px-2 py-1 text-[10px] font-bold uppercase tracking-widest rounded-sm">Expédiée</span>;
      case 'delivered': return <span className="bg-indigo-100 text-indigo-800 px-2 py-1 text-[10px] font-bold uppercase tracking-widest rounded-sm">Livrée</span>;
      case 'cancelled': return <span className="bg-rose-100 text-rose-800 px-2 py-1 text-[10px] font-bold uppercase tracking-widest rounded-sm">Annulée</span>;
      default: return null;
    }
  };

  const displayUser = currentUser || user;
  
  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
            Mon Compte
          </h1>
          <p className="text-slate-500">Bienvenue, {displayUser?.name}</p>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <div className="w-full md:w-64 flex-shrink-0">
            <div className="bg-white rounded-sm shadow-sm overflow-hidden">
              <nav className="flex flex-col">
                <button 
                  onClick={() => setActiveTab('profile')}
                  className={`flex items-center gap-3 p-4 text-sm font-medium border-l-4 transition-colors ${activeTab === 'profile' ? 'border-amber-500 text-amber-600 bg-amber-50/50' : 'border-transparent text-slate-600 hover:bg-slate-50'}`}
                >
                  <User className="w-5 h-5" /> Informations
                </button>
                <button 
                  onClick={() => setActiveTab('orders')}
                  className={`flex items-center gap-3 p-4 text-sm font-medium border-l-4 transition-colors ${activeTab === 'orders' ? 'border-amber-500 text-amber-600 bg-amber-50/50' : 'border-transparent text-slate-600 hover:bg-slate-50'}`}
                >
                  <Package className="w-5 h-5" /> Mes commandes
                </button>
                <button 
                  onClick={() => setActiveTab('addresses')}
                  className={`flex items-center gap-3 p-4 text-sm font-medium border-l-4 transition-colors ${activeTab === 'addresses' ? 'border-amber-500 text-amber-600 bg-amber-50/50' : 'border-transparent text-slate-600 hover:bg-slate-50'}`}
                >
                  <MapPin className="w-5 h-5" /> Adresses
                </button>
                <button 
                  onClick={() => setActiveTab('wishlist')}
                  className={`flex items-center gap-3 p-4 text-sm font-medium border-l-4 transition-colors ${activeTab === 'wishlist' ? 'border-amber-500 text-amber-600 bg-amber-50/50' : 'border-transparent text-slate-600 hover:bg-slate-50'}`}
                >
                  <Heart className="w-5 h-5" /> Liste de souhaits
                </button>
                <button 
                  onClick={handleLogout}
                  className="flex items-center gap-3 p-4 text-sm font-medium text-rose-600 hover:bg-rose-50 transition-colors border-l-4 border-transparent"
                >
                  <LogOut className="w-5 h-5" /> Déconnexion
                </button>
              </nav>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1">
            {activeTab === 'profile' && (
              <div className="bg-white p-6 md:p-8 rounded-sm shadow-sm">
                <h2 className="text-xl font-bold text-slate-900 mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>Informations personnelles</h2>
                <form className="space-y-4 max-w-md">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Nom complet</label>
                    <input type="text" defaultValue={displayUser?.name} className="w-full border border-slate-200 px-4 py-2 focus:outline-none focus:border-amber-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                    <input type="email" defaultValue={displayUser?.email} className="w-full border border-slate-200 px-4 py-2 focus:outline-none focus:border-amber-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Téléphone</label>
                    <input type="tel" defaultValue={displayUser?.phone || ''} className="w-full border border-slate-200 px-4 py-2 focus:outline-none focus:border-amber-500" />
                  </div>
                  <button type="submit" className="bg-slate-900 text-white px-6 py-2 font-bold uppercase tracking-widest text-sm hover:bg-slate-800 transition-colors mt-4">
                    Enregistrer
                  </button>
                </form>
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="bg-white p-6 md:p-8 rounded-sm shadow-sm">
                <h2 className="text-xl font-bold text-slate-900 mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>Historique des commandes</h2>
                
                {userLoading || ordersLoading ? (
                  <div className="flex justify-center py-8"><div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div></div>
                ) : orders && orders.length > 0 ? (
                  <div className="space-y-4">
                    {orders.map((order: any) => (
                      <div key={order.id} className="border border-slate-100 rounded-sm p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-slate-300 transition-colors">
                        <div>
                          <div className="flex items-center gap-3 mb-1">
                            <span className="font-bold text-slate-900">{order.order_number}</span>
                            {getStatusBadge(order.status)}
                          </div>
                          <p className="text-sm text-slate-500">Passée le {new Date(order.created_at).toLocaleDateString('fr-FR')}</p>
                          <p className="text-sm font-medium text-slate-900 mt-1">{order.total_amount} DH</p>
                        </div>
                        <Link 
                          to="/compte/commandes/$id"
                          params={{ id: order.id.toString() }}
                          className="flex items-center text-sm font-semibold text-amber-600 hover:text-amber-700"
                        >
                          Détails <ChevronRight className="w-4 h-4 ml-1" />
                        </Link>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 bg-slate-50 rounded-sm border border-slate-100">
                    <Package className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-500 mb-4">Vous n'avez pas encore passé de commande.</p>
                    <Link to="/catalogue" className="text-amber-600 font-bold hover:underline">Découvrir nos parfums</Link>
                  </div>
                )}
              </div>
            )}

            {(activeTab === 'addresses' || activeTab === 'wishlist') && (
              <div className="bg-white p-6 md:p-8 rounded-sm shadow-sm flex flex-col items-center justify-center text-center py-16">
                <h2 className="text-xl font-bold text-slate-900 mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>Bientôt disponible</h2>
                <p className="text-slate-500">Cette fonctionnalité est en cours de développement.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
