import { Link, useLocation } from '@tanstack/react-router';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Tags, 
  Ticket, 
  DollarSign, 
  LogOut,
  Settings
} from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';

const navigation = [
  { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { name: 'Produits', href: '/admin/produits', icon: Package },
  { name: 'Ajouter produit', href: '/admin/produits/new', icon: Package },
  { name: 'Commandes', href: '/admin/commandes', icon: ShoppingCart },
  { name: 'Collections', href: '/admin/collections', icon: Tags },
  { name: 'Coupons', href: '/admin/coupons', icon: Ticket },
  { name: 'Revenus', href: '/admin/revenus', icon: DollarSign },
];

export default function AdminSidebar() {
  const location = useLocation();
  const logout = useAuthStore(state => state.logout);

  return (
    <div className="flex h-full flex-col bg-slate-900 text-slate-300 w-64 flex-shrink-0">
      {/* Brand */}
      <div className="h-16 flex items-center px-6 bg-slate-950 border-b border-slate-800">
        <span className="text-xl font-bold text-white tracking-widest" style={{ fontFamily: 'Playfair Display, serif' }}>
          PARFUME <span className="text-amber-500">ADMIN</span>
        </span>
      </div>

      {/* Nav links */}
      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1 px-3">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href || (location.pathname.startsWith(item.href) && item.href !== '/admin');
            return (
              <li key={item.name}>
                <Link
                  to={item.href}
                  className={`group flex items-center gap-3 rounded-sm px-3 py-2 text-sm font-medium transition-colors ${
                    isActive 
                      ? 'bg-amber-500/10 text-amber-500' 
                      : 'hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <item.icon className={`h-5 w-5 flex-shrink-0 ${isActive ? 'text-amber-500' : 'text-slate-400 group-hover:text-white'}`} />
                  {item.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer / Settings */}
      <div className="border-t border-slate-800 p-4 space-y-2">
        <Link
          to="/admin/parametres"
          className={`group flex w-full items-center gap-3 rounded-sm px-3 py-2 text-sm font-medium transition-colors ${
            location.pathname === '/admin/parametres'
              ? 'bg-amber-500/10 text-amber-500'
              : 'text-slate-400 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <Settings className={`h-5 w-5 flex-shrink-0 ${
            location.pathname === '/admin/parametres' ? 'text-amber-500' : 'text-slate-400 group-hover:text-white'
          }`} />
          Paramètres
        </Link>
        <button 
          onClick={logout}
          className="flex w-full items-center gap-3 rounded-sm px-3 py-2 text-sm font-medium text-rose-400 hover:bg-rose-500/10 hover:text-rose-400 transition-colors"
        >
          <LogOut className="h-5 w-5" />
          Déconnexion
        </button>
      </div>
    </div>
  );
}
