import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';
import { CheckCircle2, ShoppingCart, Minus, Sparkles, Package } from 'lucide-react';
import { api } from '../lib/api';
import { useCartStore } from '../store/useCartStore';
import SEO from '../components/shared/SEO';

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=80';

const fetchBuilderDecants = async () => {
  const response = await api.get('/packs/builder');
  return response.data;
};

export default function PackBuilder() {
  const navigate = useNavigate();
  const { addItem } = useCartStore();
  const [filter, setFilter] = useState('all');
  const [selectedItems, setSelectedItems] = useState<any[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { data: decants, isLoading } = useQuery({
    queryKey: ['builder-decants'],
    queryFn: fetchBuilderDecants,
  });

  const filteredDecants = decants?.filter((d: any) => filter === 'all' || d.gender === filter) || [];

  const handleToggleItem = (decant: any) => {
    if (selectedItems.find(i => i.id === decant.id)) {
      setSelectedItems(selectedItems.filter(i => i.id !== decant.id));
    } else {
      if (selectedItems.length >= 5) {
        return;
      }
      setSelectedItems([...selectedItems, decant]);
    }
  };

  const handleAddCustomPack = async () => {
    if (selectedItems.length < 2) {
      return;
    }

    setIsSubmitting(true);
    try {
      // Validate with API and get calculated pricing
      const response = await api.post('/packs/custom', {
        items: selectedItems.map(i => ({ id: i.id, name: i.name, price: i.price }))
      });

      if (response.data.success) {
        const customPack = response.data.pack;
        addItem({
          productId: customPack.id,
          name: customPack.name,
          brand: 'Parfume Pointe',
          price: customPack.price,
          image: selectedItems[0].image_url || FALLBACK_IMAGE, // Use first item's image as pack cover
          stock: 10,
          capacity: 'Pack Sur-Mesure',
        }, 1);

        navigate({ to: '/panier' });
      }
    } catch (e) {
      console.error("Erreur lors de la création du pack.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const subtotal = selectedItems.reduce((acc, item) => acc + item.price, 0);
  const discount = selectedItems.length >= 2 ? subtotal * 0.15 : 0;
  const total = subtotal - discount;

  return (
    <div className="bg-[#F7F3EF] min-h-screen pb-24">
      <SEO 
        title="Pack Sur-Mesure | Parfume Pointe" 
        description="Composez votre propre coffret de décantés 10ml et profitez de 15% de réduction."
      />

      {/* Premium Hero Header */}
      <div className="pt-32 pb-16 md:pt-40 md:pb-20 text-center px-4 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#C9A74E] via-transparent to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#C9A74E]/10 text-[#C9A74E] text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-6 border border-[#C9A74E]/20">
            Pack sur-mesure
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-[#3A2A20] mb-6 leading-tight" style={{ fontFamily: 'Playfair Display, serif' }}>
            Composez votre <br className="hidden md:block" /> coffret 10ml
          </h1>
          <div className="w-24 h-px bg-[#C9A74E] mx-auto mb-8"></div>
          <p className="text-[#3A2A20]/70 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
            Choisissez entre 2 et 5 parfums et profitez de 15% de réduction.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-8 lg:gap-12">
        
        {/* Left: Selector */}
        <div className="flex-1 order-1">
          {/* Filters */}
          <div className="flex justify-center md:justify-start gap-3 mb-10 overflow-x-auto pb-4 scrollbar-hide">
            {[
              { id: 'all', label: 'Tous' },
              { id: 'men', label: 'Hommes' },
              { id: 'women', label: 'Femmes' },
              { id: 'unisex', label: 'Mixte' },
            ].map(f => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`px-8 py-3 rounded-full text-[10px] font-bold uppercase tracking-[0.15em] transition-all duration-300 whitespace-nowrap border ${
                  filter === f.id 
                    ? 'bg-[#C9A74E] border-[#C9A74E] text-white shadow-lg shadow-[#C9A74E]/20' 
                    : 'bg-white border-[#C9A74E]/10 text-[#3A2A20]/60 hover:border-[#C9A74E]/40'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {isLoading ? (
            <div className="flex justify-center py-24">
              <div className="w-12 h-12 border-2 border-[#C9A74E] border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8">
              {filteredDecants.map((decant: any) => {
                const isSelected = !!selectedItems.find(i => i.id === decant.id);
                return (
                  <div 
                    key={decant.id}
                    onClick={() => handleToggleItem(decant)}
                    className={`relative bg-white rounded-[2rem] overflow-hidden cursor-pointer border-2 transition-all duration-500 group ${
                      isSelected 
                        ? 'border-[#C9A74E] shadow-xl scale-[1.02]' 
                        : 'border-[#C9A74E]/5 shadow-sm hover:shadow-md hover:border-[#C9A74E]/30'
                    }`}
                  >
                    <div className="aspect-[4/5] relative overflow-hidden">
                      <img 
                        src={decant.image_url || FALLBACK_IMAGE} 
                        alt={decant.name} 
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = FALLBACK_IMAGE;
                        }}
                        className={`w-full h-full object-cover transition-transform duration-1000 ease-out ${
                          isSelected ? 'scale-110' : 'group-hover:scale-110'
                        }`} 
                      />
                      <div className={`absolute inset-0 transition-opacity duration-500 ${
                        isSelected ? 'bg-[#3A2A20]/40 opacity-100' : 'bg-transparent opacity-0 group-hover:bg-[#3A2A20]/20 group-hover:opacity-100'
                      }`}></div>
                      
                      {isSelected && (
                        <div className="absolute top-4 right-4">
                          <div className="w-8 h-8 rounded-full bg-[#C9A74E] text-white flex items-center justify-center shadow-lg">
                            <CheckCircle2 className="w-5 h-5" />
                          </div>
                        </div>
                      )}
                      
                      <div className="absolute top-4 left-4">
                        <span className="px-2 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[#3A2A20] text-[8px] font-bold uppercase tracking-wider shadow-sm">
                          {decant.gender === 'men' ? 'Homme' : decant.gender === 'women' ? 'Femme' : 'Mixte'}
                        </span>
                      </div>
                    </div>
                    <div className="p-5 text-center">
                      <p className="text-[9px] text-[#3A2A20]/40 font-bold uppercase tracking-widest mb-1">{decant.brand}</p>
                      <h3 className="text-sm font-bold text-[#3A2A20] line-clamp-1" style={{ fontFamily: 'Playfair Display, serif' }}>{decant.name}</h3>
                      <p className="text-base font-bold text-[#C9A74E] mt-2">{decant.price} DH</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Summary Sticky Panel */}
        <div className="w-full lg:w-96 order-2 lg:order-2">
          <div className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-xl lg:sticky lg:top-32 border-t-8 border-[#C9A74E]">
            <div className="flex items-center gap-3 mb-8">
              <Package className="w-6 h-6 text-[#C9A74E]" />
              <h2 className="text-2xl font-bold text-[#3A2A20]" style={{ fontFamily: 'Playfair Display, serif' }}>
                Votre Sélection
              </h2>
            </div>

            {selectedItems.length === 0 ? (
              <div className="text-center py-12 px-4 rounded-3xl bg-[#F7F3EF]/50 border-2 border-dashed border-[#C9A74E]/20 text-[#3A2A20]/50 flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mb-4 shadow-sm">
                  <Sparkles className="w-8 h-8 text-[#C9A74E]/30" />
                </div>
                <p className="text-sm leading-relaxed">Veuillez sélectionner au moins 2 parfums pour composer votre pack.</p>
              </div>
            ) : (
              <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 mb-8 custom-scrollbar">
                {selectedItems.map(item => (
                  <div key={item.id} className="flex justify-between items-center bg-[#F7F3EF]/30 p-4 rounded-2xl border border-[#F7F3EF] group transition-all duration-300 hover:bg-white hover:border-[#C9A74E]/20 hover:shadow-sm">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0">
                        <img src={item.image_url || FALLBACK_IMAGE} className="w-full h-full object-cover" alt={item.name} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[#3A2A20] line-clamp-1">{item.name}</p>
                        <p className="text-[10px] text-[#3A2A20]/40 font-medium">{item.brand}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-[#3A2A20]">{item.price} DH</span>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleToggleItem(item);
                        }} 
                        className="text-[#3A2A20]/20 hover:text-rose-500 transition-colors p-1"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Pricing */}
            <div className="space-y-4 mb-10 pt-6 border-t border-[#F7F3EF]">
              <div className="flex justify-between text-[#3A2A20]/60 text-sm">
                <span>Sous-total ({selectedItems.length})</span>
                <span className="font-semibold">{subtotal} DH</span>
              </div>
              {selectedItems.length >= 2 && (
                <div className="flex justify-between text-[#C9A74E] text-sm font-bold">
                  <span className="flex items-center gap-2"><Sparkles className="w-4 h-4" /> Réduction Pack (15%)</span>
                  <span>-{discount.toFixed(0)} DH</span>
                </div>
              )}
              <div className="flex justify-between items-end pt-4 mt-2">
                <span className="font-bold text-[#3A2A20] uppercase tracking-widest text-[10px] opacity-40">Total final</span>
                <span className="text-4xl font-bold text-[#3A2A20] leading-none">{total.toFixed(0)} DH</span>
              </div>
            </div>

            <button 
              disabled={selectedItems.length < 2 || isSubmitting}
              onClick={handleAddCustomPack}
              className="w-full bg-[#C9A74E] text-white h-16 rounded-full flex items-center justify-center font-bold uppercase tracking-widest text-xs hover:bg-[#3A2A20] transition-all duration-500 disabled:bg-[#3A2A20]/10 disabled:text-[#3A2A20]/30 disabled:cursor-not-allowed shadow-xl shadow-[#C9A74E]/20"
            >
              {isSubmitting ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Création...</span>
                </div>
              ) : (
                <><ShoppingCart className="w-5 h-5 mr-3" /> Ajouter au panier</>
              )}
            </button>
            
            {selectedItems.length > 0 && selectedItems.length < 2 && (
              <p className="text-[10px] text-center text-[#C9A74E] mt-6 font-bold uppercase tracking-widest animate-pulse">
                Sélectionnez encore {2 - selectedItems.length} parfum(s) minimum
              </p>
            )}
            
            <p className="mt-6 text-[9px] text-center text-[#3A2A20]/30 font-medium uppercase tracking-widest leading-relaxed">
              Livraison gratuite dès 500 DH <br /> Paiement sécurisé à la livraison
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
