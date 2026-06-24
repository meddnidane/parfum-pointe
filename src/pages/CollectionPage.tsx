import { useParams, Link } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';
import { getCollectionBySlug } from '../services/collectionService';
import { motion } from 'framer-motion';
import { Loader2, ArrowLeft } from 'lucide-react';
import ProductCard from '../components/product/ProductCard';
import { useProducts } from '../hooks/useProducts';
import type { Product } from '../services/productService';

export default function CollectionPage() {
  const { slug } = useParams({ from: '/collections/$slug' });

  const { data: collection, isLoading: isCollectionLoading, isError: isCollectionError } = useQuery({
    queryKey: ['collection', slug],
    queryFn: () => getCollectionBySlug(slug as string),
    enabled: !!slug,
    retry: false
  });

  const { getProducts } = useProducts();
  const { data: productsData, isLoading: isProductsLoading } = getProducts();
  const products = Array.isArray(productsData) ? productsData : productsData?.data ?? [];

  const collectionProducts = products.filter((p: Product) => 
    p.collection_id === collection?.id || p.collection?.slug === slug
  );

  const isLoading = isCollectionLoading || isProductsLoading;

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-white">
        <Loader2 className="w-10 h-10 text-amber-500 animate-spin mb-4" />
        <p className="text-slate-500 font-medium">Chargement de la collection...</p>
      </div>
    );
  }

  if (isCollectionError || !collection) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
          <ArrowLeft className="w-10 h-10" />
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mb-4">Collection introuvable</h1>
        <p className="text-slate-500 mb-8 max-w-md mx-auto">La collection que vous recherchez n'existe pas ou n'est plus disponible.</p>
        <Link 
          to="/catalogue"
          className="bg-slate-900 text-white px-8 py-3 font-bold uppercase tracking-widest text-xs hover:bg-slate-800 transition-colors"
        >
          Retour au catalogue
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen pb-24 pt-32">
      {/* Header Collection - Clean Ecommerce Style */}
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 border-b-4 border-black">
          <div className="max-w-3xl">
            <Link 
              to="/collections" 
              className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-gray-400 hover:text-black transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" /> Retour aux collections
            </Link>
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-5xl md:text-7xl font-black text-black uppercase tracking-tighter mb-6"
            >
              {collection.name}
            </motion.h1>
            {collection.description && (
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-gray-500 text-lg md:text-xl font-medium max-w-2xl leading-relaxed"
              >
                {collection.description}
              </motion.p>
            )}
          </div>
          
          <div className="hidden md:block">
            <div className="w-48 h-48 rounded-3xl overflow-hidden border border-gray-200 bg-gray-50 p-4">
              <img 
                src={collection.image_url || 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=400&q=80'} 
                alt={collection.name} 
                className="w-full h-full object-contain mix-blend-multiply"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Barre de filtres - Minimaliste */}
      <div className="max-w-7xl mx-auto px-6 mb-12 flex flex-col sm:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-4">
          <span className="text-xs font-black uppercase tracking-widest text-black bg-gray-100 px-4 py-2 rounded-full">
            {collectionProducts.length} Fragrances
          </span>
        </div>
        <div className="flex gap-4 w-full sm:w-auto">
          <select className="w-full sm:w-auto bg-gray-50 border-2 border-gray-100 rounded-xl px-6 py-3 text-xs font-bold uppercase tracking-widest focus:outline-none focus:border-black transition-all appearance-none cursor-pointer">
            <option>Trier par : Pertinence</option>
            <option>Prix : Croissant</option>
            <option>Prix : Décroissant</option>
          </select>
        </div>
      </div>

      {/* Grille de produits */}
      <div className="max-w-7xl mx-auto px-6">
        {collectionProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 md:gap-10">
            {collectionProducts.map((product: Product) => (
                <ProductCard key={product.id} product={product} />
              ))}
          </div>
        ) : (
          <div className="text-center py-32 bg-gray-50 rounded-[3rem] border-2 border-dashed border-gray-200">
            <p className="text-gray-400 font-bold uppercase tracking-widest text-sm">Aucun produit trouvé dans cette collection.</p>
          </div>
        )}
      </div>
    </div>
  );
}
