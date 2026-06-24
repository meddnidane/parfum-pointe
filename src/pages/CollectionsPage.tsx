import { Link } from '@tanstack/react-router';
import { useProducts } from '../hooks/useProducts';
import { Search, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';
import SEO from '../components/shared/SEO';

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80';

export default function CollectionsPage() {
  const { getCollections } = useProducts();
  const { data: collections, isLoading, isError } = getCollections();

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = FALLBACK_IMAGE;
  };

  if (isLoading) {
    return (
      <div className="bg-white min-h-screen pt-32">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="h-12 w-64 bg-gray-100 mb-12 animate-pulse rounded-xl" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="rounded-[28px] overflow-hidden border border-gray-200">
                <div className="h-[340px] bg-gray-50 animate-pulse" />
                <div className="h-24 bg-gray-100 animate-pulse" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center px-4 max-w-md">
          <div className="w-16 h-16 bg-gray-100 flex items-center justify-center mx-auto mb-6 rounded-full">
             <Search className="w-8 h-8 text-gray-300" strokeWidth={1.5} />
          </div>
          <h2 className="text-2xl font-black text-black mb-2 uppercase tracking-tight">Erreur de chargement</h2>
          <p className="text-gray-500 mb-8 font-medium">Impossible de charger les collections pour le moment.</p>
          <button 
            onClick={() => window.location.reload()} 
            className="bg-black text-white px-10 py-4 rounded-full font-black uppercase tracking-widest text-xs hover:bg-gray-800 transition-all active:scale-95"
          >
            <RotateCcw className="w-4 h-4 mr-2 inline" /> Réessayer
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen pt-32">
      <SEO title="Collections | Parfume Pointe" description="Explorez nos collections exclusives." />
      
      <div className="max-w-7xl mx-auto px-6 py-16">
        <h1 className="text-5xl md:text-6xl font-black text-black mb-12 uppercase tracking-tighter">
          Collections
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {(collections || []).map((collection: any, index: number) => {
            // Alternate background color based on index
            const bgColors = ['bg-[#F3F4F6]', 'bg-[#F9FAFB]', 'bg-[#FDF2F8]', 'bg-[#F0FDFA]'];
            const cardBg = bgColors[index % bgColors.length];

            return (
              <motion.div
                key={collection.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.5 }}
              >
                <Link 
                  to="/collections/$slug" 
                  params={{ slug: collection.slug }}
                  className="group flex flex-col h-full rounded-[28px] border border-gray-300 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 active:scale-[0.98]"
                >
                  {/* Top: Image Centered */}
                  <div className={`h-[340px] relative overflow-hidden flex items-center justify-center p-6 ${cardBg}`}>
                    <img 
                      src={collection.image_url || FALLBACK_IMAGE} 
                      alt={collection.name} 
                      onError={handleImageError}
                      className="max-h-[260px] w-full object-contain transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>

                  {/* Bottom: Content Area */}
                  <div className="bg-[#EDEEF2] p-6 flex flex-col justify-between flex-1 border-t border-gray-300">
                    <div>
                      <h3 className="text-2xl font-black text-black uppercase tracking-tight flex items-center justify-between group-hover:text-gray-700 transition-colors">
                        {collection.name}
                        <span className="text-3xl transform transition-transform duration-300 group-hover:translate-x-2">→</span>
                      </h3>
                      
                      {collection.description && (
                        <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mt-2 line-clamp-1 opacity-60">
                          {collection.description}
                        </p>
                      )}
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
