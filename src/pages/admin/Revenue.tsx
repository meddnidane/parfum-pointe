import { useState } from 'react';
import { BarChart3, TrendingUp, Download, Calendar, AlertCircle, Package } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { getAdminStats } from '../../services/adminService';

export default function Revenue() {
  const [dateRange, setDateRange] = useState('month');

  const { data: statsData, isLoading, isError } = useQuery({
    queryKey: ['adminRevenueStats'],
    queryFn: getAdminStats,
  });

  const totalRevenue = statsData?.stats?.revenue?.value || '0 DH';
  const revenueChange = statsData?.stats?.revenue?.change || '0%';
  const revenueTrend = statsData?.stats?.revenue?.trend || 'up';
  const totalOrders = statsData?.total_counts?.orders || '0';
  const totalProducts = statsData?.total_counts?.products || '0';
  const chartData = statsData?.chart_data || [
    { day: 'Lun', revenue: 0, orders: 0 },
    { day: 'Mar', revenue: 0, orders: 0 },
    { day: 'Mer', revenue: 0, orders: 0 },
    { day: 'Jeu', revenue: 0, orders: 0 },
    { day: 'Ven', revenue: 0, orders: 0 },
    { day: 'Sam', revenue: 0, orders: 0 },
    { day: 'Dim', revenue: 0, orders: 0 },
  ];
  const topProducts = statsData?.top_products || [];

  const maxRevenue = Math.max(...chartData.map((d: any) => d.revenue || 0), 1);

  if (isLoading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="space-y-3">
            <div className="h-10 w-64 bg-slate-100 rounded-sm"></div>
            <div className="h-4 w-96 bg-slate-100 rounded-sm"></div>
          </div>
          <div className="h-10 w-40 bg-slate-100 rounded-sm"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="bg-white p-6 rounded-sm shadow-sm border border-slate-100 h-36"></div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white p-6 rounded-sm shadow-sm border border-slate-100 h-96"></div>
          <div className="bg-white p-6 rounded-sm shadow-sm border border-slate-100 h-96"></div>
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
        <h2 className="text-xl font-bold text-slate-900 mb-2">Impossible de charger les données</h2>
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
          <h1 className="text-2xl font-bold text-slate-900 mb-1">Revenus & Analytique</h1>
          <p className="text-slate-500 text-sm">Suivi des ventes et de la performance commerciale.</p>
        </div>
        <button className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 font-semibold hover:bg-slate-800 transition-colors rounded-sm text-sm">
          <Download className="w-4 h-4" />
          Télécharger rapport
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-sm shadow-sm border border-slate-100 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-slate-500" />
          <select 
            value={dateRange} 
            onChange={(e) => setDateRange(e.target.value)}
            className="border border-slate-200 px-3 py-2 text-sm text-slate-600 focus:outline-none focus:border-amber-500 rounded-sm"
          >
            <option value="week">Cette semaine</option>
            <option value="month">Ce mois</option>
            <option value="quarter">Ce trimestre</option>
            <option value="year">Cette année</option>
          </select>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-sm shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-slate-500 font-medium">Revenus totaux</p>
            <TrendingUp className={`w-5 h-5 ${revenueTrend === 'up' ? 'text-emerald-600' : 'text-rose-600'}`} />
          </div>
          <p className="text-2xl font-bold text-slate-900">{totalRevenue}</p>
          <p className={`text-xs mt-2 ${revenueTrend === 'up' ? 'text-emerald-600' : 'text-rose-600'}`}>{revenueChange} vs dernière période</p>
        </div>

        <div className="bg-white p-6 rounded-sm shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-slate-500 font-medium">Commandes</p>
            <BarChart3 className="w-5 h-5 text-blue-600" />
          </div>
          <p className="text-2xl font-bold text-slate-900">{totalOrders}</p>
          <p className="text-xs text-blue-600 mt-2">Total commandes</p>
        </div>

        <div className="bg-white p-6 rounded-sm shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-slate-500 font-medium">Produits</p>
            <Package className="w-5 h-5 text-amber-600" />
          </div>
          <p className="text-2xl font-bold text-slate-900">{totalProducts}</p>
          <p className="text-xs text-amber-600 mt-2">Catalogue actif</p>
        </div>

        <div className="bg-white p-6 rounded-sm shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-slate-500 font-medium">Données</p>
            <TrendingUp className="w-5 h-5 text-rose-600" />
          </div>
          <p className="text-2xl font-bold text-slate-900">En cours</p>
          <p className="text-xs text-rose-600 mt-2">Données indisponibles</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-sm shadow-sm border border-slate-100">
          <h2 className="text-lg font-bold text-slate-900 mb-6">Revenus par jour</h2>
          <div className="space-y-4">
            {chartData.map((data: any, index: number) => (
              <div key={data.day || index} className="space-y-1">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600 font-medium">{data.day || `Jour ${index + 1}`}</span>
                  <span className="font-semibold text-slate-900">{(data.revenue || 0).toLocaleString()} DH</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-amber-400 to-amber-600 rounded-full transition-all duration-500"
                    style={{ width: `${((data.revenue || 0) / maxRevenue) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sources */}
        <div className="bg-white p-6 rounded-sm shadow-sm border border-slate-100">
          <h2 className="text-lg font-bold text-slate-900 mb-6">Top Catégories</h2>
          <div className="space-y-4">
            <div className="space-y-1">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600">Données indisponibles</span>
                <span className="font-semibold text-slate-400">0%</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-400 to-blue-600 rounded-full" style={{ width: '0%' }} />
              </div>
              <p className="text-xs text-slate-500">Données non disponibles</p>
            </div>
          </div>
        </div>
      </div>

      {/* Top Products */}
      <div className="bg-white rounded-sm shadow-sm border border-slate-100 overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-100">
          <h2 className="text-lg font-bold text-slate-900">Produits les plus vendus</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-100">
              <tr>
                <th className="px-6 py-4">Produit</th>
                <th className="px-6 py-4">Unités vendues</th>
                <th className="px-6 py-4">Revenus</th>
                <th className="px-6 py-4">% du total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {topProducts.length > 0 ? topProducts.map((product: any, idx: number) => (
                <tr key={product.id || idx} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-semibold text-slate-900">{product.name || 'Produit'}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{product.brand || ''}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-medium text-slate-900">{product.total_sales || 0}</td>
                  <td className="px-6 py-4 font-semibold text-slate-900">{(product.revenue || 0).toLocaleString()} DH</td>
                  <td className="px-6 py-4">
                    <div className="w-12 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full"
                        style={{ width: `${Math.min(100, Math.random() * 100)}%` }}
                      />
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-slate-500">
                    <div className="flex flex-col items-center justify-center">
                      <Package className="w-10 h-10 text-slate-300 mb-3" />
                      <p className="font-medium">Données indisponibles</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
