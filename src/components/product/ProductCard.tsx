import { Link } from '@tanstack/react-router';
import { ShoppingCart, Check } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';
import { useState } from 'react';
import type { Product } from '../../services/productService';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const isOutOfStock = product.stock <= 0;
  const isPromo = product.promoPrice && product.promoPrice < product.price;
  const productSlug = product.slug || product.id?.toString() || '';
  const productImage = product.image_url || product.image || 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=500&q=80';

  const addItem = useCartStore(state => state.addItem);
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    addItem({ 
      productId: Number(product.id),
      name: product.name,
      brand: product.brand || '',
      price: Number(product.promoPrice || product.price),
      image: productImage,
      stock: Number(product.stock)
    }, 1);

    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="group flex flex-col h-full bg-white rounded-xl md:rounded-2xl p-3 md:p-4 border border-gold/5 shadow-sm hover:shadow-md transition-all duration-500 animate-fade-in text-center">
      {/* Image Container */}
      <Link 
        to="/produit/$slug" 
        params={{ slug: productSlug }}
        className="relative aspect-[3/4] bg-beige/30 rounded-lg md:rounded-xl overflow-hidden mb-4 md:mb-6 block"
      >
        <img 
          src={productImage} 
          alt={product.name} 
          className={`w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110 ${isOutOfStock ? 'opacity-40 grayscale' : ''}`}
        />
        
        {/* Badges */}
        <div className="absolute top-2 left-2 z-10 flex flex-col gap-1.5">
          {isOutOfStock ? (
            <span className="bg-luxury-black/80 backdrop-blur-md text-white text-[7px] md:text-[8px] font-bold px-2.5 py-1 rounded-full uppercase tracking-widest">
              Épuisé
            </span>
          ) : isPromo ? (
            <span className="bg-gold text-white text-[7px] md:text-[8px] font-bold px-2.5 py-1 rounded-full uppercase tracking-widest shadow-lg shadow-gold/20">
              Offre
            </span>
          ) : null}
        </div>

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-500" />
      </Link>

      {/* Infos */}
      <div className="flex flex-col flex-grow items-center">
        <p className="text-[8px] md:text-[9px] text-gold font-bold uppercase tracking-[0.2em] mb-1.5">
          {product.brand || product.collection?.name || 'Maison Parfume Pointe'}
        </p>
        <Link 
          to="/produit/$slug"
          params={{ slug: productSlug }}
          className="text-base md:text-lg font-bold text-luxury-black leading-snug hover:text-gold transition-colors line-clamp-2 mb-2 md:mb-3 font-serif"
        >
          {product.name}
        </Link>
        
        <div className="mt-auto w-full">
          <div className="flex items-center justify-center gap-2.5 mb-4 md:mb-6">
            {isPromo ? (
              <>
                <p className="text-luxury-black font-bold text-base md:text-lg">{product.promoPrice} DH</p>
                <p className="text-slate-300 line-through text-[10px] md:text-xs font-medium">{product.price} DH</p>
              </>
            ) : (
              <p className="text-luxury-black font-bold text-base md:text-lg">{product.price} DH</p>
            )}
          </div>
          
          {/* Action Button */}
          {!isOutOfStock ? (
            <button 
              onClick={handleAddToCart}
              className={`w-full soft-button !py-3 !md:py-3.5 !text-[8px] md:!text-[9px] shadow-sm min-h-[44px] ${
                isAdded ? '!bg-emerald-500 !shadow-none' : ''
              }`}
            >
              {isAdded ? (
                <span className="flex items-center justify-center gap-1.5"><Check className="w-3 h-3 md:w-3.5 md:h-3.5" /> Ajouté</span>
              ) : (
                <span className="flex items-center justify-center gap-1.5"><ShoppingCart className="w-3 h-3 md:w-3.5 md:h-3.5" /> Ajouter</span>
              )}
            </button>
          ) : (
            <div className="w-full py-3 !md:py-3.5 text-[8px] md:text-[9px] font-bold uppercase tracking-widest text-slate-300 border border-slate-100 rounded-full min-h-[44px] flex items-center justify-center">
              Indisponible
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
