import { useState } from 'react';
import { useParams, Link } from '@tanstack/react-router';
import { motion } from 'framer-motion';
import { ShoppingCart, MessageCircle, Truck, ShieldCheck, ChevronRight, Search } from 'lucide-react';
import ProductCard from '../components/product/ProductCard';
import { useCartStore } from '../store/useCartStore';
import { useProducts } from '../hooks/useProducts';
import type { Product } from '../services/productService';
import { toast } from 'sonner';
import SEO from '../components/shared/SEO';

export default function ProductDetail() {
  const { slug } = useParams({ from: '/produit/$slug' });
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((state) => state.addItem);

  const { getProduct, getProducts } = useProducts();
  const { data: product, isLoading, isError } = getProduct(slug as string);
  const { data: allProductsData } = getProducts();
  const allProducts = Array.isArray(allProductsData) ? allProductsData : allProductsData?.data ?? [];

  if (isLoading) {
    return (
      <div className="bg-beige min-h-screen pt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 animate-pulse">
            <div className="w-full lg:w-1/2 space-y-8">
              <div className="aspect-[4/5] bg-beige-dark/30 rounded-2xl" />
              <div className="flex gap-4">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-24 h-28 bg-beige-dark/20 rounded-xl" />
                ))}
              </div>
            </div>
            <div className="w-full lg:w-1/2 space-y-10">
              <div className="space-y-4">
                <div className="h-3 w-24 bg-beige-dark/30 rounded" />
                <div className="h-12 w-3/4 bg-beige-dark/30 rounded-lg" />
                <div className="h-8 w-1/4 bg-beige-dark/30 rounded-lg" />
              </div>
              <div className="h-px w-full bg-beige-dark/20" />
              <div className="grid grid-cols-2 gap-8">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="h-10 w-full bg-beige-dark/10 rounded-lg" />
                ))}
              </div>
              <div className="h-16 w-full bg-beige-dark/30 rounded-full" />
              <div className="space-y-4">
                <div className="h-4 w-full bg-beige-dark/10 rounded" />
                <div className="h-4 w-full bg-beige-dark/10 rounded" />
                <div className="h-4 w-2/3 bg-beige-dark/10 rounded" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (isError || !product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-beige px-4 text-center">
        <div className="w-24 h-24 bg-white flex items-center justify-center mb-8 rounded-full shadow-sm border border-gold/10">
          <Search className="w-10 h-10 text-slate-300" strokeWidth={1} />
        </div>
        <h1 className="text-4xl font-bold mb-6 text-luxury-black font-serif">Fragrance introuvable</h1>
        <p className="text-slate-500 mb-10 max-w-md leading-relaxed">Désolé, nous n'avons pas pu trouver le parfum que vous recherchez. Il a peut-être été retiré de notre collection.</p>
        <Link to="/catalogue" className="soft-button">
          Retour au catalogue
        </Link>
      </div>
    );
  }

  const isOutOfStock = product.stock <= 0;
  const isPromo = product.promoPrice && product.promoPrice < product.price;
  const productImage = product.image_url || product.image || 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=80';
  
  const images = [productImage];

  const relatedProducts = allProducts.filter((p: Product) => 
    p.collection_id === product?.collection_id && p.id !== product?.id
  ).slice(0, 4);

  const handleAddToCart = () => {
    addItem({
      productId: Number(product.id),
      name: product.name,
      brand: product.brand || '',
      price: Number(product.promoPrice || product.price),
      image: productImage,
      capacity: `${product.size_ml}ml`,
      stock: Number(product.stock)
    }, Number(quantity));
    
    toast.success(`${product.name} ajouté au panier`, {
      style: { background: '#C9A74E', color: '#FFFFFF', border: 'none', borderRadius: '9999px' }
    });
  };

  return (
    <div className="bg-beige min-h-screen pt-24 pb-32">
      <SEO 
        title={product.name} 
        description={product.description || `Découvrez ${product.name} de ${product.brand}. Un parfum exceptionnel disponible sur Parfume Pointe.`}
        image={productImage}
      />
      
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
          <Link to="/" className="hover:text-gold transition-colors">Accueil</Link>
          <span className="w-1 h-1 bg-gold/30 rounded-full" />
          <Link to="/catalogue" className="hover:text-gold transition-colors">Catalogue</Link>
          {product.collection && (
            <>
              <span className="w-1 h-1 bg-gold/30 rounded-full" />
              <span className="text-luxury-black">{product.collection.name}</span>
            </>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Left: Image Gallery */}
          <div className="w-full lg:w-1/2 flex flex-col gap-6">
            <div className="relative aspect-[4/5] bg-white overflow-hidden shadow-sm group rounded-2xl border border-gold/10">
              {isOutOfStock ? (
                <div className="absolute top-6 left-6 z-10 bg-luxury-black text-white text-[10px] font-bold px-4 py-2 uppercase tracking-[0.2em] rounded-full">
                  Épuisé
                </div>
              ) : isPromo ? (
                <div className="absolute top-6 left-6 z-10 bg-gold text-white text-[10px] font-bold px-4 py-2 uppercase tracking-[0.2em] rounded-full">
                  Édition Limitée
                </div>
              ) : null}
              
              <motion.img 
                key={activeImage}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                src={images[activeImage]} 
                alt={product.name} 
                className="w-full h-full object-cover" 
              />
              
              <div className="absolute inset-0 bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex gap-4 overflow-x-auto pb-2">
                {images.map((img, idx) => (
                  <button 
                    key={idx} 
                    onClick={() => setActiveImage(idx)}
                    className={`w-24 h-28 flex-shrink-0 bg-white overflow-hidden transition-all duration-300 rounded-xl border-2 ${activeImage === idx ? 'border-gold shadow-lg shadow-gold/10' : 'border-transparent opacity-60 hover:opacity-100'}`}
                  >
                    <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product Info */}
          <div className="w-full lg:w-1/2 flex flex-col py-4">
            <div className="mb-10">
              <span className="text-gold font-bold tracking-[0.4em] uppercase text-[10px] mb-4 block">
                {product.brand || "Maison Parfume Pointe"}
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-luxury-black mb-6 leading-tight">
                {product.name}
              </h1>
              
              <div className="flex items-baseline gap-6 mb-8">
                {isPromo ? (
                  <>
                    <span className="text-3xl font-bold text-luxury-black">{product.promoPrice} DH</span>
                    <span className="text-lg text-slate-300 line-through font-medium">{product.price} DH</span>
                  </>
                ) : (
                  <span className="text-3xl font-bold text-luxury-black">{product.price} DH</span>
                )}
              </div>
              
              <div className="h-px w-20 bg-gold/30" />
            </div>

            {/* Attributes Grid */}
            <div className="grid grid-cols-2 gap-y-8 gap-x-12 mb-12">
              <div className="flex flex-col gap-2">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Genre</span>
                <span className="text-sm font-bold text-luxury-black uppercase tracking-wider">{product.gender || 'Unisex'}</span>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Volume</span>
                <span className="text-sm font-bold text-luxury-black uppercase tracking-wider">{product.size_ml}ml</span>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Catégorie</span>
                <span className="text-sm font-bold text-luxury-black uppercase tracking-wider">{product.collection?.name || 'Signature'}</span>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Disponibilité</span>
                <span className={`text-sm font-bold uppercase tracking-wider ${isOutOfStock ? 'text-rose-500' : 'text-emerald-600'}`}>
                  {isOutOfStock ? 'Épuisé' : 'En Stock'}
                </span>
              </div>
            </div>

            {/* Actions */}
            {!isOutOfStock ? (
              <div className="flex flex-col sm:flex-row gap-6 mb-16">
                <div className="flex items-center bg-white border border-beige-dark h-16 px-6 group transition-colors focus-within:border-gold rounded-full">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))} 
                    className="text-slate-400 hover:text-gold transition-colors w-6 h-full flex items-center justify-center font-bold"
                  >-</button>
                  <input 
                    type="text" 
                    readOnly 
                    value={quantity} 
                    className="w-12 text-center bg-transparent font-bold text-luxury-black pointer-events-none"
                  />
                  <button 
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))} 
                    className="text-slate-400 hover:text-gold transition-colors w-6 h-full flex items-center justify-center font-bold"
                  >+</button>
                </div>
                <button 
                  onClick={handleAddToCart}
                  className="flex-1 soft-button !h-16 flex items-center justify-center gap-3 shadow-xl shadow-gold/10"
                >
                  <ShoppingCart className="w-4 h-4" />
                  Ajouter au Panier
                </button>
              </div>
            ) : (
              <div className="bg-white p-8 border border-beige-dark/50 rounded-2xl shadow-sm mb-16 text-center">
                <p className="text-slate-500 text-sm mb-6 leading-relaxed italic">Cette fragrance est temporairement absente de notre collection.</p>
                <button className="w-full soft-button-outline !py-4 flex items-center justify-center gap-3">
                  <MessageCircle className="w-4 h-4" /> Alerte de réassort
                </button>
              </div>
            )}

            {/* Description */}
            <div className="space-y-6 mb-16">
              <h3 className="text-[10px] font-bold text-luxury-black uppercase tracking-[0.3em] pb-4 border-b border-slate-100">L'Art de la Fragrance</h3>
              <p className="text-slate-500 leading-loose text-sm font-light italic">
                {product.description || "Une création olfactive d'exception, alliant tradition et modernité pour une signature unique."}
              </p>
            </div>

            {/* Guarantees */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-4 p-5 bg-white border border-slate-50">
                <div className="w-10 h-10 bg-luxury-cream flex items-center justify-center">
                  <Truck className="w-4 h-4 text-gold" strokeWidth={1} />
                </div>
                <span className="text-[10px] font-bold text-luxury-black uppercase tracking-widest">Livraison Prestige</span>
              </div>
              <div className="flex items-center gap-4 p-5 bg-white border border-slate-50">
                <div className="w-10 h-10 bg-luxury-cream flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4 text-gold" strokeWidth={1} />
                </div>
                <span className="text-[10px] font-bold text-luxury-black uppercase tracking-widest">100% Authentique</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-40">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div className="max-w-md">
                <span className="text-gold font-bold tracking-widest uppercase text-[10px] mb-4 block">Inspirations</span>
                <h2 className="text-4xl font-bold text-luxury-black font-serif">Dans le même sillage</h2>
              </div>
              <Link to="/catalogue" className="text-[10px] font-bold uppercase tracking-[0.2em] text-luxury-black hover:text-gold transition-colors flex items-center gap-2 group border-b border-luxury-black pb-1">
                Explorer tout <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
              {relatedProducts.map((p: Product) => (
              <ProductCard key={p.id} product={p} />
            ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
