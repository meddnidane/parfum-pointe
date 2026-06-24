import { useState, useEffect } from 'react';
import { Link } from '@tanstack/react-router';
import { ShoppingCart, User, Menu, X, ShieldAlert, Search } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';
import { useAuthStore } from '../../store/useAuthStore';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { items } = useCartStore();
  const { user } = useAuthStore();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { name: 'Accueil', to: '/' },
    { name: 'Catalogue', to: '/catalogue' },
    { name: 'Collections', to: '/collections' },
    { name: 'Packs', to: '/packs' },
    { name: 'Suivi commande', to: '/suivi-commande' },
    { name: 'Contact', to: '/contact' },
  ];

  return (
    <nav className={`sticky top-0 z-50 w-full transition-all duration-300 ${
      isScrolled 
        ? 'bg-[#F7F3EF]/95 backdrop-blur-md shadow-md border-b border-[#E8DCCB] py-0' 
        : 'bg-[#F7F3EF] border-b border-[#E8DCCB]/50 py-0'
    }`}>
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14 md:h-[72px]">
          
          {/* Left: Mobile Hamburger & Desktop Logo */}
          <div className="flex items-center flex-1 md:flex-none">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 -ml-1 text-[#3A2A20] hover:text-[#C9A74E] transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
            
            <Link to="/" className="hidden md:flex flex-col group">
              <span className="text-2xl font-bold tracking-[0.2em] text-[#3A2A20] transition-colors group-hover:text-[#C9A74E]" style={{ fontFamily: 'Playfair Display, serif' }}>
                PARFUME
              </span>
              <span className="text-[9px] font-bold tracking-[0.5em] text-[#C9A74E] uppercase -mt-1">
                POINTE
              </span>
            </Link>
          </div>

          {/* Center: Desktop Menu & Mobile Logo */}
          <div className="flex-1 flex justify-center items-center">
            {/* Mobile Logo */}
            <Link to="/" className="md:hidden flex flex-col items-center group">
              <span className="text-lg font-bold tracking-[0.2em] text-[#3A2A20]" style={{ fontFamily: 'Playfair Display, serif' }}>
                PARFUME
              </span>
              <span className="text-[6px] font-bold tracking-[0.4em] text-[#C9A74E] uppercase -mt-0.5">
                POINTE
              </span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8 lg:space-x-12">
              {links.map((link) => (
                <Link
                  key={link.name}
                  to={link.to}
                  className="relative text-[10px] font-bold text-[#3A2A20]/60 hover:text-[#C9A74E] transition-all uppercase tracking-[0.2em] group py-2"
                  activeProps={{ className: 'text-[#3A2A20] !opacity-100' }}
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-px bg-[#C9A74E] transition-all duration-300 group-hover:w-full"></span>
                </Link>
              ))}
            </div>
          </div>

          {/* Right: Icons */}
          <div className="flex items-center justify-end flex-1 md:flex-none gap-1 md:gap-4">
            <Link to="/catalogue" className="p-2 rounded-full text-[#3A2A20]/70 hover:bg-[#C9A74E]/10 hover:text-[#C9A74E] transition-all">
              <Search className="w-4 h-4" />
            </Link>
            
            <div>
              {user?.role === 'admin' ? (
                <Link to="/admin" className="p-2 rounded-full text-[#3A2A20]/70 hover:bg-[#C9A74E]/10 hover:text-[#C9A74E] transition-all" title="Dashboard Admin">
                  <ShieldAlert className="w-4 h-4" />
                </Link>
              ) : (
                <Link to="/compte" className="p-2 rounded-full text-[#3A2A20]/70 hover:bg-[#C9A74E]/10 hover:text-[#C9A74E] transition-all">
                  <User className="w-4 h-4" />
                </Link>
              )}
            </div>
            
            <Link to="/panier" className="relative p-2 rounded-full text-[#3A2A20] hover:bg-[#C9A74E] hover:text-white transition-all group">
              <ShoppingCart className="w-4 h-4" />
              {items.length > 0 && (
                <span className="absolute top-0.5 right-0.5 bg-[#C9A74E] text-white text-[7px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-lg border-2 border-[#F7F3EF] group-hover:border-[#C9A74E]">
                  {items.reduce((total, item) => total + item.quantity, 0)}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-[100] md:hidden">
          <div className="absolute inset-0 bg-[#3A2A20]/40 backdrop-blur-sm" onClick={() => setIsOpen(false)}></div>
          <div className="absolute top-0 left-0 w-4/5 max-w-sm h-full bg-[#F7F3EF] shadow-2xl flex flex-col p-8 transform transition-transform duration-500 ease-out">
            <div className="flex justify-between items-center mb-12">
              <div className="flex flex-col">
                <span className="text-2xl font-bold tracking-[0.2em] text-[#3A2A20] font-serif">PARFUME</span>
                <span className="text-[8px] font-bold tracking-[0.4em] text-[#C9A74E] uppercase -mt-1">POINTE</span>
              </div>
              <button 
                onClick={() => setIsOpen(false)} 
                className="p-2 bg-white rounded-full shadow-sm text-[#3A2A20]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="space-y-8 flex flex-col">
              {links.map((link) => (
                <Link
                  key={link.name}
                  to={link.to}
                  onClick={() => setIsOpen(false)}
                  className="text-2xl font-serif text-[#3A2A20]/60 hover:text-[#C9A74E] transition-all flex items-center justify-between group"
                  activeProps={{ className: 'text-[#C9A74E] font-bold' }}
                >
                  {link.name}
                  <span className="w-8 h-px bg-[#C9A74E]/30 group-hover:w-12 transition-all"></span>
                </Link>
              ))}
            </div>

            <div className="mt-auto space-y-8">
              <div className="h-px bg-[#E8DCCB] w-full" />
              <div className="flex flex-col gap-4">
                <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#3A2A20]/40">Suivez-nous</p>
                <div className="flex gap-6 text-[#3A2A20]">
                  <span className="text-xs font-bold hover:text-[#C9A74E] cursor-pointer transition-colors">Instagram</span>
                  <span className="text-xs font-bold hover:text-[#C9A74E] cursor-pointer transition-colors">TikTok</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
