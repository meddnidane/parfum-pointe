import React, { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { Trash2, Plus, Minus, ArrowRight, Ticket, ShoppingBag } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { toast } from 'sonner';
import SEO from '../components/shared/SEO';

export default function Cart() {
  const { 
    items, 
    removeItem, 
    updateQuantity, 
    getSubtotal, 
    getShippingCost, 
    getTotal,
    coupon,
    applyCoupon,
    removeCoupon
  } = useCartStore();

  const [couponCode, setCouponCode] = useState('');
  
  const subtotal = getSubtotal();
  const shipping = getShippingCost();
  const total = getTotal();

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;
    
    const success = await applyCoupon(couponCode);
    if (!success) {
      toast.error('Code promo invalide ou expiré.');
    } else {
      toast.success('Code promo appliqué !');
      setCouponCode('');
    }
  };

  if (items.length === 0) {
    return (
      <div className="bg-beige min-h-screen flex flex-col items-center justify-center px-4 text-center">
        <div className="relative mb-8">
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-sm border border-gold/10">
            <ShoppingBag className="w-10 h-10 text-gold/30" strokeWidth={1.5} />
          </div>
          <div className="absolute -top-1 -right-1 w-7 h-7 bg-gold rounded-full flex items-center justify-center text-white font-bold text-xs shadow-lg">
            0
          </div>
        </div>
        <h1 className="text-4xl font-bold text-luxury-black mb-6">
          Votre panier est vide
        </h1>
        <p className="text-slate-500 mb-10 max-w-md leading-relaxed">
          Il semble que vous n'ayez pas encore ajouté de parfums à votre panier. 
          Découvrez nos collections exclusives et trouvez votre signature olfactive.
        </p>
        <div className="flex flex-col sm:flex-row gap-6">
          <Link 
            to="/catalogue" 
            className="soft-button min-w-[220px] inline-flex items-center justify-center gap-3"
          >
            Découvrir le catalogue <ArrowRight className="w-4 h-4" />
          </Link>
          <Link 
            to="/" 
            className="soft-button-outline min-w-[220px]"
          >
            Retour à l'accueil
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-beige min-h-screen py-12 md:py-32">
      <SEO title="Mon Panier" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-bold text-luxury-black mb-12">
          Votre Panier ({items.length})
        </h1>

        <div className="flex flex-col lg:flex-row gap-16">
          {/* Cart Items */}
          <div className="flex-1">
            {/* Table Header (Desktop) */}
            <div className="hidden md:grid grid-cols-12 gap-4 pb-6 border-b border-beige-dark text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">
              <div className="col-span-6">Produit</div>
              <div className="col-span-3 text-center">Quantité</div>
              <div className="col-span-3 text-right">Total</div>
            </div>

            {/* Items */}
            <div className="divide-y divide-beige-dark/50">
              {items.map((item) => (
                <div key={item.id} className="py-8 md:py-10 flex flex-col md:grid md:grid-cols-12 gap-6 md:items-center">
                  
                  {/* Product Info */}
                  <div className="col-span-6 flex gap-6 md:gap-8">
                    <Link 
                      to="/produit/$slug" 
                      params={{ slug: item.productId.toString() }}
                      className="w-24 h-24 md:w-36 md:h-36 bg-white rounded-2xl overflow-hidden flex-shrink-0 shadow-sm border border-gold/5"
                    >
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" />
                    </Link>
                    <div className="flex flex-col justify-center">
                      <p className="text-[10px] text-gold font-bold uppercase tracking-[0.2em] mb-2">
                        {item.brand}
                      </p>
                      <Link 
                        to="/produit/$slug" 
                        params={{ slug: item.productId.toString() }}
                        className="text-lg font-bold text-luxury-black hover:text-gold transition-colors mb-1"
                      >
                        {item.name}
                      </Link>
                      {item.capacity && <p className="text-xs text-slate-400 mb-3">{item.capacity}</p>}
                      <p className="text-sm font-bold text-luxury-black md:hidden">{item.price} DH</p>
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="col-span-3 flex md:justify-center mt-4 md:mt-0">
                    <div className="flex items-center bg-white border border-beige-dark rounded-full w-32 justify-between px-4 h-12">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="text-slate-400 hover:text-gold transition-colors px-1"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="font-bold text-luxury-black text-sm">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="text-slate-400 hover:text-gold transition-colors px-1"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Price & Remove */}
                  <div className="col-span-3 flex items-center justify-between md:justify-end mt-4 md:mt-0">
                    <span className="font-bold text-luxury-black text-lg hidden md:block">
                      {item.price * item.quantity} DH
                    </span>
                    <button 
                      onClick={() => removeItem(item.id)}
                      className="w-10 h-10 bg-white border border-beige-dark rounded-full flex items-center justify-center text-slate-400 hover:text-rose-500 hover:border-rose-100 transition-all md:ml-8 shadow-sm"
                      title="Supprimer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-[450px]">
            <div className="bg-white p-8 md:p-10 rounded-[2rem] shadow-xl shadow-gold/5 border border-gold/5 sticky top-32">
              <h2 className="text-2xl font-bold text-luxury-black mb-8">
                Résumé de la commande
              </h2>

              <div className="space-y-6 text-sm mb-8 border-b border-beige-dark pb-8">
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 font-medium">Sous-total</span>
                  <span className="font-bold text-luxury-black text-lg">{subtotal} DH</span>
                </div>
                
                {/* Shipping info */}
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 font-medium">Livraison</span>
                  {shipping === 0 ? (
                    <span className="font-bold text-emerald-600 uppercase text-[10px] tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">Gratuite</span>
                  ) : (
                    <span className="font-bold text-luxury-black">{shipping} DH</span>
                  )}
                </div>

                {/* Progress bar for free shipping */}
                {shipping > 0 && (
                  <div className="pt-2">
                    <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">
                      <span>Manque {500 - subtotal} DH pour livraison gratuite</span>
                      <span className="text-gold">500 DH</span>
                    </div>
                    <div className="w-full h-1.5 bg-beige rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gold transition-all duration-1000" 
                        style={{ width: `${Math.min(100, (subtotal / 500) * 100)}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Coupon display */}
                {coupon && (
                  <div className="flex justify-between items-center text-emerald-600 bg-emerald-50/50 p-4 rounded-2xl border border-emerald-100/50">
                    <div className="flex items-center gap-3">
                      <Ticket className="w-4 h-4" />
                      <span className="font-bold uppercase tracking-widest text-xs">{coupon.code}</span>
                    </div>
                    <button onClick={removeCoupon} className="text-xs font-bold uppercase tracking-widest hover:text-emerald-800">Retirer</button>
                  </div>
                )}
              </div>

              {/* Total */}
              <div className="flex justify-between items-end mb-10">
                <span className="text-sm font-bold uppercase tracking-widest text-slate-400">Total TTC</span>
                <span className="text-4xl font-bold text-luxury-black leading-none">{total} DH</span>
              </div>

              {/* Checkout Button */}
              <Link 
                to="/checkout" 
                className="soft-button w-full !h-16 flex items-center justify-center gap-3 shadow-xl shadow-gold/10 mb-8"
              >
                Passer la commande <ArrowRight className="w-5 h-5" />
              </Link>

              {/* Promo Code Form */}
              <div className="pt-8 border-t border-beige-dark">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-4">Code promo</p>
                <form onSubmit={handleApplyCoupon} className="flex gap-3">
                  <input 
                    type="text" 
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Ex: WELCOME10"
                    className="flex-1 soft-input !py-3 !text-xs !rounded-full"
                  />
                  <button 
                    type="submit"
                    className="bg-luxury-black text-white px-8 py-3 font-bold uppercase tracking-widest text-[10px] rounded-full hover:bg-black transition-all active:scale-95"
                  >
                    OK
                  </button>
                </form>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
