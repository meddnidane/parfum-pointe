import { 
  TrendingUp, 
  ShoppingCart, 
  Package,
  ArrowUpRight,
  ArrowDownRight,
  AlertCircle,
  BarChart3,
  Users
} from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { getAdminStats } from '../../services/adminService';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { motion } from 'framer-motion';
import { Link } from '@tanstack/react-router';

export default function Dashboard() {
  const { data: apiStats, isLoading, isError } = useQuery({
    queryKey: ['adminStats'],
    queryFn: getAdminStats,
  });

  if (isLoading) {
    return (
      <div className="space-y-8 animate-pulse">
        <div className="flex justify-between items-end">
          <div className="space-y-3">
            <div className="h-10 w-64 bg-slate-100 rounded-sm"></div>
            <div className="h-4 w-96 bg-slate-100 rounded-sm"></div>
          </div>
          <div className="flex gap-4">
            <div className="h-10 w-32 bg-slate-100 rounded-sm"></div>
            <div className="h-10 w-32 bg-slate-100 rounded-sm"></div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="bg-white p-6 rounded-sm shadow-sm border border-slate-100 h-32"></div>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-sm shadow-sm border border-slate-100 h-[400px]"></div>
          <div className="bg-white rounded-sm shadow-sm border border-slate-100 h-[400px]"></div>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center text-rose-600">
        <AlertCircle className="w-12 h-12 mb-4" />
        <h2 className="text-xl font-bold">Erreur de chargement</h2>
        <p>Impossible de charger les statistiques du tableau de bord.</p>
      </div>
    );
  }

  const stats = [
    { name: 'Revenus du mois', value: apiStats?.stats?.revenue?.value || '0 DH', change: apiStats?.stats?.revenue?.change || '0%', trend: apiStats?.stats?.revenue?.trend || 'up', icon: TrendingUp },
    { name: 'Commandes en cours', value: apiStats?.stats?.pending_orders?.value || '0', change: apiStats?.stats?.pending_orders?.change || '0%', trend: apiStats?.stats?.pending_orders?.trend || 'up', icon: ShoppingCart },
    { name: 'Taux de conversion', value: apiStats?.stats?.conversion_rate?.value || '0%', change: apiStats?.stats?.conversion_rate?.change || '0%', trend: apiStats?.stats?.conversion_rate?.trend || 'up', icon: BarChart3 },
    { name: 'Produits en stock', value: apiStats?.stats?.stock?.value || '0', change: apiStats?.stats?.stock?.change || '0 alertes', trend: apiStats?.stats?.stock?.trend || 'up', icon: Package },
  ];

  const recentOrders = apiStats?.recent_orders || [];
  const topProducts = apiStats?.top_products || [];
  const lowStockProducts = apiStats?.low_stock_products || [];
  const chartData = apiStats?.chart_data || [];
  const maxRevenue = Math.max(...chartData.map((d: any) => d.revenue), 1);

  const getStatusStyle = (status: string) => {
    switch(status.toLowerCase()) {
      case 'paid': case 'livrée': case 'delivered': return 'bg-emerald-100 text-emerald-800';
      case 'pending': case 'en attente': return 'bg-amber-100 text-amber-800';
      case 'shipped': case 'expédiée': return 'bg-blue-100 text-blue-800';
      case 'cancelled': case 'annulée': return 'bg-rose-100 text-rose-800';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  return (
    <div className="space-y-10 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h1 className="text-4xl font-bold text-luxury-black mb-2 font-serif">Tableau de bord</h1>
          <p className="text-slate-500 text-sm">Gestion de la Maison Parfume Pointe.</p>
        </div>
        <div className="flex gap-4">
           <div className="bg-white px-6 py-3 border border-slate-100 shadow-sm flex items-center gap-4 group hover:border-gold transition-colors">
             <div className="w-10 h-10 bg-luxury-cream flex items-center justify-center">
               <Users className="w-5 h-5 text-gold" strokeWidth={1.5} />
             </div>
             <div className="flex flex-col">
               <span className="text-lg font-bold text-luxury-black leading-none">{apiStats?.total_counts?.users}</span>
               <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Clients</span>
             </div>
           </div>
           <div className="bg-white px-6 py-3 border border-slate-100 shadow-sm flex items-center gap-4 group hover:border-gold transition-colors">
             <div className="w-10 h-10 bg-luxury-cream flex items-center justify-center">
               <Package className="w-5 h-5 text-gold" strokeWidth={1.5} />
             </div>
             <div className="flex flex-col">
               <span className="text-lg font-bold text-luxury-black leading-none">{apiStats?.total_counts?.products}</span>
               <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Produits</span>
             </div>
           </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat) => (
          <div key={stat.name} className="luxury-card p-8 group">
            <div className="flex items-center justify-between mb-6">
              <div className="w-12 h-12 bg-luxury-cream flex items-center justify-center transition-transform group-hover:scale-110">
                <stat.icon className="w-6 h-6 text-gold" strokeWidth={1.5} />
              </div>
              <div className={`flex items-center gap-1 text-[11px] font-bold uppercase tracking-widest ${
                stat.trend === 'up' ? 'text-emerald-600' : 'text-rose-600'
              }`}>
                {stat.trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {stat.change}
              </div>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-2">{stat.name}</p>
              <h3 className="text-3xl font-bold text-luxury-black">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-white border border-slate-100 p-8 shadow-sm">
          <div className="flex justify-between items-center mb-10 pb-6 border-b border-slate-50">
            <h2 className="text-xl font-bold text-luxury-black font-serif">Activité (7 derniers jours)</h2>
            <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest">
               <div className="flex items-center gap-2">
                 <div className="w-3 h-3 bg-gold" /> <span>Revenus</span>
               </div>
            </div>
          </div>
          <div className="flex items-end gap-3 h-72">
            {chartData.map((d: any) => (
              <div key={d.date} className="flex-1 flex flex-col items-center gap-4 group">
                <div className="relative w-full flex flex-col justify-end h-full">
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: `${(d.revenue / maxRevenue) * 100}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="w-full bg-gold/10 group-hover:bg-gold/30 transition-colors relative"
                  >
                    <div className="absolute top-0 left-0 w-full h-[2px] bg-gold" />
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-luxury-black text-white text-[9px] px-3 py-1.5 font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 shadow-xl">
                      {d.revenue} DH
                    </div>
                  </motion.div>
                </div>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{d.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Low Stock Alert */}
        <div className="bg-luxury-black p-8 text-white flex flex-col relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="flex items-center gap-3 mb-10 pb-6 border-b border-white/10 relative z-10">
            <AlertCircle className="w-5 h-5 text-gold" />
            <h2 className="text-xl font-bold font-serif">Alertes Stock</h2>
          </div>
          <div className="space-y-6 relative z-10 flex-1 overflow-y-auto pr-2">
            {lowStockProducts.length > 0 ? lowStockProducts.map((product: any) => (
              <div key={product.id} className="group/item border-b border-white/5 pb-4 last:border-0">
                <div className="flex items-center justify-between mb-3">
                  <p className="font-bold text-sm tracking-wide group-hover/item:text-gold transition-colors">{product.name}</p>
                  <span className={`text-[8px] font-bold px-2 py-1 uppercase tracking-widest border ${
                    product.stock === 0 ? 'border-rose-500 text-rose-500' : 'border-gold text-gold'
                  }`}>
                    {product.stock === 0 ? 'Rupture' : 'Critique'}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex-1 h-[2px] bg-white/10 overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(100, (product.stock / 10) * 100)}%` }}
                      className="h-full bg-gold"
                    />
                  </div>
                  <span className="text-[10px] font-bold text-white/40">{product.stock}/10</span>
                </div>
              </div>
            )) : (
              <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                <Package className="w-12 h-12 mb-4" strokeWidth={1} />
                <p className="text-xs uppercase tracking-widest">Tout est en stock</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Orders */}
        <div className="lg:col-span-2 bg-white border border-slate-100 shadow-sm overflow-hidden">
          <div className="px-8 py-6 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
            <h2 className="text-xl font-bold text-luxury-black font-serif">Commandes récentes</h2>
            <Link to="/admin/commandes" className="text-[10px] font-bold text-gold uppercase tracking-[0.2em] hover:text-luxury-black transition-colors">Voir tout</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-[10px] font-bold uppercase tracking-widest text-slate-400 border-b border-slate-50">
                <tr>
                  <th className="px-8 py-5">N° Commande</th>
                  <th className="px-8 py-5">Client</th>
                  <th className="px-8 py-5">Date</th>
                  <th className="px-8 py-5">Montant</th>
                  <th className="px-8 py-5">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {recentOrders.length > 0 ? recentOrders.map((order: any) => (
                  <tr key={order.id} className="hover:bg-luxury-cream/50 transition-colors group">
                    <td className="px-8 py-6 font-bold text-luxury-black group-hover:text-gold transition-colors">{order.order_number}</td>
                    <td className="px-8 py-6 text-slate-600 font-medium">{order.user?.name || order.guest_name || 'Invité'}</td>
                    <td className="px-8 py-6 text-slate-400 text-xs font-bold uppercase">{format(new Date(order.created_at), 'dd MMM, HH:mm', { locale: fr })}</td>
                    <td className="px-8 py-6 font-bold text-luxury-black">{order.total_amount} DH</td>
                    <td className="px-8 py-6">
                      <span className={`inline-flex items-center px-3 py-1 text-[8px] font-bold uppercase tracking-widest border ${getStatusStyle(order.status).replace('bg-', 'border-').replace('text-', 'text-')}`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={5} className="px-8 py-20 text-center text-slate-400 uppercase tracking-widest text-xs">Aucune commande récente</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white border border-slate-100 shadow-sm overflow-hidden">
          <div className="px-8 py-6 border-b border-slate-50 bg-slate-50/50">
            <h2 className="text-xl font-bold text-luxury-black font-serif">Ventes Stars</h2>
          </div>
          <div className="p-0">
            <table className="w-full text-left">
              <thead className="text-[10px] font-bold uppercase tracking-widest text-slate-400 border-b border-slate-50">
                <tr>
                  <th className="px-6 py-5">Fragrance</th>
                  <th className="px-6 py-5 text-center">Unités</th>
                  <th className="px-6 py-5 text-right">CA</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {topProducts.length > 0 ? topProducts.map((product: any) => (
                  <tr key={product.product_id} className="hover:bg-luxury-cream/50 transition-colors">
                    <td className="px-6 py-5">
                      <p className="font-bold text-luxury-black text-xs line-clamp-1 uppercase tracking-wider">{product.product_name}</p>
                    </td>
                    <td className="px-6 py-5 text-center font-bold text-gold text-xs">{product.total_sold}</td>
                    <td className="px-6 py-5 text-right font-bold text-luxury-black text-xs whitespace-nowrap">{product.total_revenue} DH</td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={3} className="px-6 py-20 text-center text-slate-400 uppercase tracking-widest text-xs">Aucune vente</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
