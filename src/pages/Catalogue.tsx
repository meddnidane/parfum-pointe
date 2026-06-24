import { useState, useEffect } from 'react';
import { Search, SlidersHorizontal, X, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';
import ProductCard from '../components/product/ProductCard';
import { useProducts } from '../hooks/useProducts';
import type { Product } from '../services/productService';
import SEO from '../components/shared/SEO';

export default function Catalogue() {
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [currentPage, setCurrentPage] = useState(1);

  // Filter states
  const [filters, setFilters] = useState({
    gender: 'all',
    collection: 'all',
    min_price: '',
    max_price: '',
    promoOnly: false,
    inStockOnly: false
  });

  const { getProducts, getCollections } = useProducts();
  
  // Fetch products with backend params
  const { data: productsData, isLoading, isError } = getProducts({
    page: currentPage,
    per_page: 12,
    search: debouncedSearch || undefined,
    collection_id: filters.collection !== 'all' ? filters.collection : undefined,
    gender: filters.gender !== 'all' ? filters.gender.toLowerCase() : undefined,
    min_price: filters.min_price || undefined,
    max_price: filters.max_price || undefined,
    sort: sortBy
  });

  const products = productsData?.data ?? [];
  const meta = productsData?.meta ?? { current_page: 1, last_page: 1, total: 0 };
  const { data: collections } = getCollections();

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setCurrentPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleFilterChange = (key: string, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  };

  const handleSortChange = (value: string) => {
    setSortBy(value);
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setFilters({
      gender: 'all',
      collection: 'all',
      min_price: '',
      max_price: '',
      promoOnly: false,
      inStockOnly: false
    });
    setSearchQuery('');
    setSortBy('newest');
    setCurrentPage(1);
  };

  if (isLoading) {
    return (
      <div className="bg-beige min-h-screen pt-24">
        <div className="bg-white py-20 border-b border-beige-dark/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="h-12 w-64 bg-beige-dark/20 mx-auto mb-4 animate-pulse rounded-lg" />
            <div className="h-4 w-96 bg-beige-dark/20 mx-auto animate-pulse rounded-lg" />
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col md:flex-row gap-12">
            <div className="hidden md:block w-64 space-y-10">
              {[1, 2, 3].map(i => (
                <div key={i} className="space-y-6">
                  <div className="h-4 w-1/3 bg-beige-dark/30 animate-pulse rounded" />
                  <div className="space-y-3">
                    <div className="h-3 w-full bg-beige-dark/20 animate-pulse rounded" />
                    <div className="h-3 w-4/5 bg-beige-dark/20 animate-pulse rounded" />
                  </div>
                </div>
              ))}
            </div>
            <div className="flex-1 grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
              {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                <div key={i} className="space-y-6">
                  <div className="aspect-[4/5] bg-beige-dark/20 animate-pulse rounded-xl" />
                  <div className="h-3 w-1/4 bg-beige-dark/20 animate-pulse rounded" />
                  <div className="h-5 w-3/4 bg-beige-dark/20 animate-pulse rounded" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-beige">
        <div className="text-center px-4 max-w-md">
          <div className="w-20 h-20 bg-white flex items-center justify-center mx-auto mb-8 rounded-full shadow-sm border border-gold/10">
             <X className="w-10 h-10 text-rose-500" />
          </div>
          <h2 className="text-3xl font-bold text-luxury-black mb-4 font-serif">Une erreur est survenue</h2>
          <p className="text-slate-500 mb-10 leading-relaxed">Nous n'avons pas pu charger notre collection. Veuillez vérifier votre connexion et réessayer.</p>
          <button 
            onClick={() => window.location.reload()}
            className="soft-button"
          >
            Réessayer maintenant
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-beige min-h-screen pt-24">
      <SEO 
        title="Notre Collection" 
        description="Parcourez notre collection complète de parfums de luxe, décantés et packs exclusifs." 
      />
      {/* Header */}
      <div className="bg-white py-20 border-b border-beige-dark/50 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-gold font-bold tracking-[0.3em] uppercase text-[10px] mb-4 block"
          >
            Maison Parfume Pointe
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-bold text-luxury-black mb-6" 
          >
            La Collection
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-slate-500 max-w-2xl mx-auto text-sm md:text-base leading-relaxed"
          >
            Une sélection rigoureuse des plus grandes maisons de parfumerie, <br className="hidden md:block" /> disponible en décantés et flacons originaux.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Toolbar (Search & Sort) */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-16">
          <button 
            onClick={() => setIsMobileFiltersOpen(true)}
            className="md:hidden w-full soft-button flex items-center justify-center gap-3"
          >
            <SlidersHorizontal className="w-4 h-4" /> Filtrer & Trier
          </button>

          <div className="relative w-full md:w-[450px] hidden md:block group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 group-focus-within:text-gold transition-colors" />
            <input 
              type="text" 
              placeholder="Quel parfum recherchez-vous ?" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="soft-input !pl-12 !py-4 shadow-sm"
            />
          </div>

          <div className="hidden md:flex items-center gap-4">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Trier par</span>
            <select 
              value={sortBy}
              onChange={(e) => handleSortChange(e.target.value)}
              className="bg-transparent font-bold text-[11px] text-luxury-black uppercase tracking-widest focus:outline-none cursor-pointer border-b border-gold/20 pb-1 hover:border-gold transition-colors"
            >
              <option value="newest">Nouveautés</option>
              <option value="price_asc">Prix croissant</option>
              <option value="price_desc">Prix décroissant</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-16">
          {/* Desktop Sidebar Filters */}
          <div className="hidden md:block w-64 flex-shrink-0 space-y-12">
            <div className="flex items-center justify-between pb-6 border-b border-beige-dark">
              <h3 className="font-bold text-luxury-black uppercase tracking-[0.2em] text-xs">Filtres</h3>
              <button 
                onClick={resetFilters}
                className="text-[9px] text-gold font-bold flex items-center gap-2 hover:text-luxury-black transition-colors uppercase tracking-widest"
              >
                <RotateCcw className="w-3 h-3" /> Réinitialiser
              </button>
            </div>

            <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <h3 className="font-bold text-luxury-black uppercase tracking-widest text-[10px] mb-6">Genre</h3>
              <div className="space-y-4">
                {['all', 'Femmes', 'Hommes', 'Unisex'].map(gender => (
                  <label key={gender} className="flex items-center gap-4 cursor-pointer group">
                    <div className="relative flex items-center justify-center">
                      <input 
                        type="radio" 
                        name="gender" 
                        checked={filters.gender === gender}
                        onChange={() => handleFilterChange('gender', gender)}
                        className="peer appearance-none w-4 h-4 rounded-full border border-beige-dark checked:border-gold transition-all"
                      />
                      <div className="absolute w-2 h-2 bg-gold rounded-full scale-0 peer-checked:scale-100 transition-transform" />
                    </div>
                    <span className={`text-xs uppercase tracking-widest transition-colors ${filters.gender === gender ? 'font-bold text-luxury-black' : 'text-slate-500 group-hover:text-gold'}`}>
                      {gender === 'all' ? 'Tous' : gender}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <h3 className="font-bold text-luxury-black uppercase tracking-widest text-[10px] mb-6">Collections</h3>
              <div className="space-y-4">
                <label className="flex items-center gap-4 cursor-pointer group">
                  <div className="relative flex items-center justify-center">
                    <input 
                      type="radio" 
                      name="collection" 
                      checked={filters.collection === 'all'}
                      onChange={() => handleFilterChange('collection', 'all')}
                      className="peer appearance-none w-4 h-4 rounded-full border border-beige-dark checked:border-gold transition-all"
                    />
                    <div className="absolute w-2 h-2 bg-gold rounded-full scale-0 peer-checked:scale-100 transition-transform" />
                  </div>
                  <span className={`text-xs uppercase tracking-widest transition-colors ${filters.collection === 'all' ? 'font-bold text-luxury-black' : 'text-slate-500 group-hover:text-gold'}`}>
                    Tout voir
                  </span>
                </label>
                {(collections || []).map((cat: any) => (
                  <label key={cat.id} className="flex items-center gap-4 cursor-pointer group">
                    <div className="relative flex items-center justify-center">
                      <input 
                        type="radio" 
                        name="collection" 
                        checked={filters.collection === cat.id.toString()}
                        onChange={() => handleFilterChange('collection', cat.id.toString())}
                        className="peer appearance-none w-4 h-4 rounded-full border border-beige-dark checked:border-gold transition-all"
                      />
                      <div className="absolute w-2 h-2 bg-gold rounded-full scale-0 peer-checked:scale-100 transition-transform" />
                    </div>
                    <span className={`text-xs uppercase tracking-widest transition-colors ${filters.collection === cat.id.toString() ? 'font-bold text-luxury-black' : 'text-slate-500 group-hover:text-gold'}`}>
                      {cat.name}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <h3 className="font-bold text-luxury-black uppercase tracking-widest text-[10px] mb-6">Budget (DH)</h3>
              <div className="flex items-center gap-4">
                <input 
                  type="number" 
                  placeholder="Min" 
                  value={filters.min_price}
                  onChange={(e) => handleFilterChange('min_price', e.target.value)}
                  className="soft-input !py-2 !px-3 !text-[10px] uppercase font-bold"
                />
                <div className="w-4 h-[1px] bg-beige-dark" />
                <input 
                  type="number" 
                  placeholder="Max" 
                  value={filters.max_price}
                  onChange={(e) => handleFilterChange('max_price', e.target.value)}
                  className="soft-input !py-2 !px-3 !text-[10px] uppercase font-bold"
                />
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="mb-10 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 flex justify-between items-center border-b border-beige-dark pb-4">
              <span>
                {meta.total} fragrance{meta.total > 1 ? 's' : ''} trouvée{meta.total > 1 ? 's' : ''}
              </span>
              {debouncedSearch && (
                <span className="text-gold italic normal-case">
                  Résultats pour "{debouncedSearch}"
                </span>
              )}
            </div>

            {products.length > 0 ? (
              <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-x-6 md:gap-y-10 lg:gap-x-8 lg:gap-y-16">
                {products.map((product: Product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="py-32 text-center bg-white border border-beige-dark/50 rounded-2xl shadow-sm">
                <div className="w-24 h-24 bg-beige flex items-center justify-center mx-auto mb-8 rounded-full relative">
                   <Search className="w-10 h-10 text-slate-300" strokeWidth={1} />
                   <div className="absolute inset-0 border border-gold/20 scale-110 rounded-full" />
                </div>
                <h3 className="text-2xl font-bold text-luxury-black mb-4">Aucune fragrance trouvée</h3>
                <p className="text-slate-500 mb-10 max-w-xs mx-auto text-sm leading-relaxed">Nous n'avons pas trouvé de parfum correspondant à vos critères actuels.</p>
                <button 
                  onClick={resetFilters}
                  className="soft-button-outline"
                >
                  Réinitialiser les filtres
                </button>
              </div>
            )}

            {/* Pagination Controls */}
            {meta.last_page > 1 && (
              <div className="mt-24 flex justify-center items-center gap-4">
                <button 
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  className="p-3 border border-beige-dark rounded-full hover:border-gold hover:text-gold transition-all disabled:opacity-20 disabled:hover:border-beige-dark disabled:hover:text-luxury-black"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                
                <div className="flex items-center gap-2">
                  {[...Array(meta.last_page)].map((_, i) => (
                    <button
                      key={i + 1}
                      onClick={() => setCurrentPage(i + 1)}
                      className={`w-12 h-12 flex items-center justify-center text-[11px] font-bold transition-all relative overflow-hidden rounded-full ${
                        currentPage === i + 1 
                          ? 'text-white' 
                          : 'text-luxury-black hover:bg-white border border-transparent hover:border-beige-dark'
                      }`}
                    >
                      {currentPage === i + 1 && (
                        <motion.div layoutId="activePage" className="absolute inset-0 bg-gold -z-10" />
                      )}
                      {i + 1}
                    </button>
                  ))}
                </div>

                <button 
                  disabled={currentPage === meta.last_page}
                  onClick={() => setCurrentPage(prev => Math.min(meta.last_page, prev + 1))}
                  className="p-3 border border-beige-dark rounded-full hover:border-gold hover:text-gold transition-all disabled:opacity-20"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Modal */}
      {isMobileFiltersOpen && (
        <div className="fixed inset-0 z-[100] flex md:hidden">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-luxury-black/40 backdrop-blur-sm" 
            onClick={() => setIsMobileFiltersOpen(false)} 
          />
          <motion.div 
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            className="relative w-full max-w-[320px] bg-white h-full flex flex-col shadow-2xl"
          >
            <div className="flex items-center justify-between p-6 border-b border-beige-dark/50">
              <h2 className="text-sm font-bold uppercase tracking-[0.2em]">Filtres</h2>
              <button onClick={() => setIsMobileFiltersOpen(false)} className="p-2 hover:rotate-90 transition-transform">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-10">
              {/* Mobile Search */}
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input 
                  type="text" 
                  placeholder="Rechercher..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="soft-input !pl-11 !py-3 !text-xs"
                />
              </div>

              {/* Mobile Sort */}
              <div>
                <h3 className="font-bold text-luxury-black uppercase tracking-widest text-[10px] mb-4">Trier par</h3>
                <select 
                  value={sortBy}
                  onChange={(e) => handleSortChange(e.target.value)}
                  className="w-full soft-input !text-xs uppercase font-bold tracking-widest bg-white"
                >
                  <option value="newest">Nouveautés</option>
                  <option value="price_asc">Prix croissant</option>
                  <option value="price_desc">Prix décroissant</option>
                </select>
              </div>

              {/* Mobile Gender */}
              <div>
                <h3 className="font-bold text-luxury-black uppercase tracking-widest text-[10px] mb-4">Genre</h3>
                <div className="space-y-4">
                  {['all', 'Femmes', 'Hommes', 'Unisex'].map(gender => (
                    <label key={gender} className="flex items-center gap-4">
                      <input 
                        type="radio" 
                        name="mobile_gender" 
                        checked={filters.gender === gender}
                        onChange={() => handleFilterChange('gender', gender)}
                        className="w-4 h-4 accent-gold rounded-full"
                      />
                      <span className="text-xs uppercase tracking-widest">{gender === 'all' ? 'Tous' : gender}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Mobile Price */}
              <div>
                <h3 className="font-bold text-luxury-black uppercase tracking-widest text-[10px] mb-4">Budget (DH)</h3>
                <div className="flex items-center gap-3">
                  <input 
                    type="number" 
                    placeholder="Min" 
                    value={filters.min_price}
                    onChange={(e) => handleFilterChange('min_price', e.target.value)}
                    className="soft-input !py-3 !text-xs"
                  />
                  <input 
                    type="number" 
                    placeholder="Max" 
                    value={filters.max_price}
                    onChange={(e) => handleFilterChange('max_price', e.target.value)}
                    className="soft-input !py-3 !text-xs"
                  />
                </div>
              </div>

              {/* Mobile Collections */}
              <div>
                <h3 className="font-bold text-luxury-black uppercase tracking-widest text-[10px] mb-4">Collections</h3>
                <div className="space-y-4 text-sm">
                  <label className="flex items-center gap-4">
                    <input 
                      type="radio" 
                      name="mobile_collection" 
                      checked={filters.collection === 'all'}
                      onChange={() => handleFilterChange('collection', 'all')}
                      className="w-4 h-4 accent-gold rounded-full"
                    />
                    <span className="text-xs uppercase tracking-widest">Tout voir</span>
                  </label>
                  {(collections || []).map((cat: any) => (
                    <label key={cat.id} className="flex items-center gap-4">
                      <input 
                        type="radio" 
                        name="mobile_collection" 
                        checked={filters.collection === cat.id.toString()}
                        onChange={() => handleFilterChange('collection', cat.id.toString())}
                        className="w-4 h-4 accent-gold rounded-full"
                      />
                      <span className="text-xs uppercase tracking-widest">{cat.name}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-beige-dark/50 grid grid-cols-2 gap-4">
              <button 
                onClick={resetFilters}
                className="soft-button-outline !py-3"
              >
                Tout effacer
              </button>
              <button 
                onClick={() => setIsMobileFiltersOpen(false)}
                className="soft-button !py-3"
              >
                Appliquer
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
