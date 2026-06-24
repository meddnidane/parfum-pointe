import { ShoppingCart, CheckCircle2, Loader2, Sparkles } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { useProducts } from '../hooks/useProducts';
import { useNavigate } from '@tanstack/react-router';
import SEO from '../components/shared/SEO';

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=80';

export default function Packs() {
  const navigate = useNavigate();
  const { addItem } = useCartStore();
  const { getPacks } = useProducts();

  const { data: packs, isLoading, isError } = getPacks();

  const handleAddPack = (pack: any) => {
    addItem({
      productId: `pack-${pack.id}`,
      name: pack.name,
      brand: 'Parfume Pointe',
      price: Number(pack.price),
      image: pack.image_url || FALLBACK_IMAGE,
      stock: 10, // Mock stock
      capacity: 'Pack de 3',
    }, 1);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7F3EF]">
        <Loader2 className="w-10 h-10 text-[#C9A74E] animate-spin" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7F3EF] text-center px-4">
        <div>
          <h2 className="text-2xl font-bold text-[#3A2A20] mb-2">Erreur de chargement</h2>
          <p className="text-[#3A2A20]/60 mb-6">Impossible de charger les packs pour le moment.</p>
          <button 
            onClick={() => window.location.reload()} 
            className="bg-[#C9A74E] text-white px-8 py-3 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-[#B8963D] transition-colors"
          >
            Réessayer
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F7F3EF] min-h-screen pb-16">
      <SEO 
        title="Packs Exclusifs | Parfume Pointe" 
        description="Découvrez nos assortiments élégants pour offrir ou explorer de nouvelles signatures olfactives."
      />
      
      {/* Premium Hero Header */}
      <div className="pt-32 pb-16 md:pt-40 md:pb-20 text-center px-4 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#C9A74E] via-transparent to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#C9A74E]/10 text-[#C9A74E] text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-6 border border-[#C9A74E]/20">
            Packs exclusifs
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-[#3A2A20] mb-6 leading-tight" style={{ fontFamily: 'Playfair Display, serif' }}>
            Composez votre <br className="hidden md:block" /> rituel parfumé
          </h1>
          <div className="w-24 h-px bg-[#C9A74E] mx-auto mb-8"></div>
          <p className="text-[#3A2A20]/70 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
            Découvrez des assortiments élégants pour offrir ou explorer de nouvelles signatures olfactives.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {packs && packs.map((pack: any) => (
            <div 
              key={pack.id} 
              className="bg-white rounded-[2rem] overflow-hidden shadow-sm border border-[#C9A74E]/10 flex flex-col group hover:shadow-xl hover:border-[#C9A74E]/30 transition-all duration-500"
            >
              {/* Image Section */}
              <div className="relative h-72 sm:h-80 overflow-hidden">
                <img 
                  src={pack.image_url || FALLBACK_IMAGE} 
                  alt={pack.name} 
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = FALLBACK_IMAGE;
                  }}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3A2A20]/60 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500"></div>
                <div className="absolute top-6 left-6">
                  <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[#3A2A20] text-[9px] font-bold uppercase tracking-wider shadow-sm">
                    {pack.gender === 'men' ? 'Homme' : pack.gender === 'women' ? 'Femme' : 'Mixte'}
                  </span>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-8 flex flex-col flex-1">
                <h2 className="text-2xl font-bold text-[#3A2A20] mb-3 group-hover:text-[#C9A74E] transition-colors duration-300" style={{ fontFamily: 'Playfair Display, serif' }}>
                  {pack.name}
                </h2>
                <p className="text-[#3A2A20]/60 text-sm mb-6 flex-1 line-clamp-3 leading-relaxed">
                  {pack.description}
                </p>

                {/* Included Products List */}
                <div className="bg-[#F7F3EF]/50 p-5 rounded-2xl mb-8 border border-[#F7F3EF]">
                  <h3 className="font-bold text-[#3A2A20] uppercase tracking-widest text-[10px] mb-4 opacity-70">Le pack contient :</h3>
                  <ul className="space-y-3">
                    {pack.included_products.map((prod: any, idx: number) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-[#3A2A20]/80">
                        <CheckCircle2 className="w-4 h-4 text-[#C9A74E] flex-shrink-0 mt-0.5" />
                        <span>
                          <span className="font-semibold">{prod.name}</span>
                          <span className="text-[#3A2A20]/40 ml-2">({prod.volume})</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Price and Action */}
                <div className="flex items-center justify-between pt-6 border-t border-[#F7F3EF]">
                  <div>
                    <p className="text-[10px] uppercase font-bold text-[#3A2A20]/40 tracking-widest mb-1">Prix exclusif</p>
                    <p className="text-3xl font-bold text-[#3A2A20]">{pack.price} DH</p>
                  </div>
                  <button 
                    onClick={() => handleAddPack(pack)}
                    className="bg-[#C9A74E] text-white p-4 rounded-2xl hover:bg-[#3A2A20] transition-all duration-300 group/btn shadow-lg shadow-[#C9A74E]/20"
                    title="Voir le pack"
                  >
                    <ShoppingCart className="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Premium Custom Pack CTA */}
      <div className="max-w-5xl mx-auto px-4 mt-24 mb-16">
        <div className="relative overflow-hidden bg-gradient-to-br from-[#3A2A20] to-[#1a130f] p-10 md:p-16 rounded-[3rem] text-center shadow-2xl">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#C9A74E]/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#C9A74E]/5 rounded-full -ml-32 -mb-32 blur-3xl"></div>
          
          <div className="relative z-10 max-w-2xl mx-auto">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#C9A74E]/20 border border-[#C9A74E]/30 mb-8">
              <Sparkles className="w-8 h-8 text-[#C9A74E]" />
            </div>
            
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              Créez votre propre rituel
            </h3>
            
            <p className="text-white/70 mb-10 text-lg leading-relaxed">
              Vous ne trouvez pas votre bonheur ? Composez vous-même votre pack sur-mesure et bénéficiez d'une expérience olfactive unique.
            </p>
            
            <button 
              onClick={() => navigate({ to: '/packs/builder' })}
              className="bg-[#C9A74E] text-white px-12 py-4 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-white hover:text-[#3A2A20] transition-all duration-500 shadow-xl shadow-black/20"
            >
              Découvrir le sur-mesure
            </button>
            
            <p className="mt-6 text-white/30 text-[10px] uppercase tracking-widest font-medium">
              Option disponible prochainement
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
