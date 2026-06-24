import React, { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useCartStore } from '../store/useCartStore';
import { CreditCard, Truck, ArrowRight, ShoppingBag, ShieldCheck } from 'lucide-react';
import { orderService } from '../services/orderService';
import { toast } from 'sonner';

export default function Checkout() {
  const navigate = useNavigate();
  const items = useCartStore(state => state.items);
  const getTotal = useCartStore(state => state.getTotal);
  const getSubtotal = useCartStore(state => state.getSubtotal);
  const getShippingCost = useCartStore(state => state.getShippingCost);
  const coupon = useCartStore(state => state.coupon);
  const clearCart = useCartStore(state => state.clearCart);

  const total = getTotal();
  const subtotal = getSubtotal();
  const shipping = getShippingCost();
  const discountAmount = coupon 
    ? (coupon.discount < 1 ? subtotal * coupon.discount : coupon.discount)
    : 0;

  const [formData, setFormData] = useState({
    guest_name: '',
    guest_email: '',
    guest_phone: '',
    address_line_1: '',
    city: 'Casablanca',
    payment_method: 'cash_on_delivery'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    setIsSubmitting(true);

    try {
      // Validate cart items
      for (const item of items) {
        const productId = Number(item.productId);
        if (!productId || isNaN(productId)) {
          toast.error("Produit invalide dans le panier, veuillez le supprimer et le rajouter.");
          setIsSubmitting(false);
          return;
        }
      }

      const payload: any = {
        guest_name: formData.guest_name,
        guest_email: formData.guest_email,
        guest_phone: formData.guest_phone,
        shipping_address: {
          address_line_1: formData.address_line_1,
          city: formData.city,
        },
        payment_method: formData.payment_method,
        items: items.map(item => ({
          product_id: Number(item.productId),
          quantity: Number(item.quantity)
        }))
      };

      if (coupon && coupon.code) {
        payload.coupon_code = coupon.code;
      }

      console.log('Checkout payload:', payload);

      const response = await orderService.createOrder(payload);
      
      if (response.success) {
        toast.success('Commande passée avec succès !');
        clearCart();
        navigate({ 
          to: '/checkout/succes', 
          search: { order_number: response.order.order_number } 
        });
      }
    } catch (err: any) {
      const message = err.response?.data?.message || 'Une erreur est survenue lors de la commande.';
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="bg-beige min-h-screen flex flex-col items-center justify-center px-4 text-center">
        <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-8 shadow-sm border border-gold/10">
          <ShoppingBag className="w-10 h-10 text-gold/30" strokeWidth={1.5} />
        </div>
        <h1 className="text-4xl font-bold mb-6 text-luxury-black">Votre panier est vide</h1>
        <p className="text-slate-500 mb-10 max-w-md leading-relaxed">
          Découvrez nos collections et trouvez le parfum qui vous correspond pour commencer votre shopping.
        </p>
        <button 
          onClick={() => navigate({ to: '/catalogue' })} 
          className="soft-button min-w-[220px]"
        >
          Retour au catalogue
        </button>
      </div>
    );
  }

  return (
    <div className="bg-beige min-h-screen pb-32 md:pb-0">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 pt-12 md:pt-32">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-luxury-black mb-8 md:mb-12">
          Validation
        </h1>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* Formulaire */}
          <div className="flex-1 bg-white p-6 md:p-8 lg:p-12 rounded-[2rem] md:rounded-[2.5rem] shadow-xl shadow-gold/5 border border-gold/5">
            <form id="checkout-form" onSubmit={handleSubmit} className="space-y-8 md:space-y-12">
              {/* Informations de contact */}
              <div>
                <h2 className="text-[10px] font-bold text-gold uppercase tracking-[0.3em] mb-6 md:mb-8 border-b border-beige-dark pb-3 md:pb-4">01. Informations de contact</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  <div className="col-span-2">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 md:mb-3 ml-1">Nom complet</label>
                    <input required type="text" name="guest_name" value={formData.guest_name} onChange={handleInputChange} className="soft-input !h-12" placeholder="Votre nom complet" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 md:mb-3 ml-1">Email</label>
                    <input required type="email" name="guest_email" value={formData.guest_email} onChange={handleInputChange} className="soft-input !h-12" placeholder="votre@email.com" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 md:mb-3 ml-1">Téléphone (WhatsApp)</label>
                    <input required type="tel" name="guest_phone" value={formData.guest_phone} onChange={handleInputChange} className="soft-input !h-12" placeholder="06 XX XX XX XX" />
                  </div>
                </div>
              </div>

              {/* Adresse de livraison */}
              <div>
                <h2 className="text-[10px] font-bold text-gold uppercase tracking-[0.3em] mb-6 md:mb-8 border-b border-beige-dark pb-3 md:pb-4">02. Adresse de livraison</h2>
                <div className="grid grid-cols-1 gap-4 md:gap-6">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 md:mb-3 ml-1">Ville</label>
                    <select name="city" value={formData.city} onChange={handleInputChange} className="soft-input bg-white appearance-none !h-12">
                      <option value="Casablanca">Casablanca</option>
                      <option value="Rabat">Rabat</option>
                      <option value="Marrakech">Marrakech</option>
                      <option value="Tanger">Tanger</option>
                      <option value="Agadir">Agadir</option>
                      <option value="Fès">Fès</option>
                      <option value="Autre">Autre ville</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 md:mb-3 ml-1">Adresse complète</label>
                    <input required type="text" name="address_line_1" value={formData.address_line_1} onChange={handleInputChange} placeholder="N° rue, quartier, résidence..." className="soft-input !h-12" />
                  </div>
                </div>
              </div>

              {/* Mode de paiement */}
              <div>
                <h2 className="text-[10px] font-bold text-gold uppercase tracking-[0.3em] mb-6 md:mb-8 border-b border-beige-dark pb-3 md:pb-4">03. Mode de paiement</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                  {[
                    { id: 'cash_on_delivery', label: 'Paiement à la livraison', icon: <Truck className="w-5 h-5 text-gold" /> },
                    { id: 'cmi', label: 'Carte Bancaire (CMI)', icon: <CreditCard className="w-5 h-5 text-gold" /> },
                    { id: 'cashplus', label: 'CashPlus / Wafacash', icon: <Truck className="w-5 h-5 text-gold" /> },
                    { id: 'bank_transfer', label: 'Virement Bancaire', icon: <CreditCard className="w-5 h-5 text-gold" /> },
                  ].map(method => (
                    <label key={method.id} className={`flex items-center justify-between p-4 md:p-6 border rounded-2xl cursor-pointer transition-all duration-300 ${formData.payment_method === method.id ? 'border-gold bg-gold/5 shadow-lg shadow-gold/5' : 'border-beige-dark hover:border-gold/30 hover:bg-beige/10'}`}>
                      <div className="flex items-center gap-3 md:gap-4">
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${formData.payment_method === method.id ? 'border-gold' : 'border-beige-dark'}`}>
                           {formData.payment_method === method.id && <div className="w-2.5 h-2.5 bg-gold rounded-full" />}
                        </div>
                        <input 
                          type="radio" 
                          name="payment_method" 
                          value={method.id} 
                          checked={formData.payment_method === method.id}
                          onChange={handleInputChange}
                          className="hidden"
                        />
                        <span className={`text-[9px] md:text-xs font-bold uppercase tracking-widest ${formData.payment_method === method.id ? 'text-luxury-black' : 'text-slate-500'}`}>{method.label}</span>
                      </div>
                      <div className={formData.payment_method === method.id ? 'text-gold' : 'text-slate-300'}>
                        {method.icon}
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </form>
          </div>

          {/* Résumé de commande */}
          <div className="w-full lg:w-[450px]">
            <div className="bg-white p-6 md:p-8 lg:p-10 rounded-[1.5rem] md:rounded-[2rem] shadow-xl shadow-gold/5 border border-gold/5 lg:sticky lg:top-32">
              <h2 className="text-xl md:text-2xl font-bold text-luxury-black mb-6 md:mb-8">Résumé</h2>
              
              <div className="space-y-4 md:space-y-6 mb-6 md:mb-8 border-b border-beige-dark pb-6 md:pb-8 max-h-[280px] md:max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
                {items.map(item => (
                  <div key={item.id} className="flex gap-4 md:gap-6">
                    <div className="w-16 h-16 md:w-20 md:h-20 bg-beige rounded-2xl overflow-hidden flex-shrink-0 relative border border-gold/5 shadow-sm">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      <span className="absolute -top-2 -right-2 bg-gold text-white text-[9px] md:text-[10px] w-5 h-5 md:w-6 md:h-6 rounded-full flex items-center justify-center font-bold shadow-lg">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 flex flex-col justify-center">
                      <p className="text-[9px] md:text-[10px] font-bold text-gold uppercase tracking-widest mb-1">{item.brand}</p>
                      <p className="font-bold text-luxury-black text-sm line-clamp-1">{item.name}</p>
                      <p className="font-bold text-luxury-black mt-1 md:mt-2 text-sm">{item.price * item.quantity} DH</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 md:space-y-4 text-xs md:text-sm mb-6 md:mb-10 border-b border-beige-dark pb-6 md:pb-8">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 font-medium">Sous-total</span>
                  <span className="font-bold text-luxury-black">{subtotal} DH</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between items-center text-emerald-600">
                    <span className="font-medium">Réduction</span>
                    <span className="font-bold">-{discountAmount} DH</span>
                  </div>
                )}
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 font-medium">Livraison</span>
                  <span className={`font-bold ${shipping === 0 ? 'text-emerald-600 uppercase text-[9px] md:text-[10px] tracking-widest' : 'text-luxury-black'}`}>
                    {shipping === 0 ? 'Gratuite' : `${shipping} DH`}
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-end mb-6 md:mb-10">
                <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-slate-400">Total TTC</span>
                <span className="text-3xl md:text-4xl font-bold text-luxury-black leading-none">{total} DH</span>
              </div>

              <button 
                type="submit" 
                form="checkout-form"
                disabled={isSubmitting}
                className="soft-button w-full !h-14 md:!h-16 flex items-center justify-center gap-2 md:gap-3 shadow-xl shadow-gold/10 disabled:opacity-50"
              >
                {isSubmitting ? 'Traitement...' : 'Confirmer la commande'}
                {!isSubmitting && <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />}
              </button>
              
              <div className="mt-6 md:mt-8 flex items-center justify-center gap-3 md:gap-4 text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 md:w-4 md:h-4 text-gold/40" />
                <p className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest">Paiement 100% sécurisé</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky confirm button on mobile */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gold/10 p-3 md:p-4 shadow-[0_-4px_20px_rgba(201,167,78,0.1)] z-40">
        <button 
          type="submit" 
          form="checkout-form"
          disabled={isSubmitting}
          className="soft-button w-full !h-12 md:!h-14 flex items-center justify-center gap-2 shadow-xl shadow-gold/10 disabled:opacity-50"
        >
          {isSubmitting ? 'Traitement...' : 'Confirmer la commande'}
          {!isSubmitting && <ArrowRight className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
}
