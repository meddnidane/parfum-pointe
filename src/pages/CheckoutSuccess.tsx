import { useSearch, Link } from '@tanstack/react-router';
import { CheckCircle, MessageCircle, Package, ArrowRight } from 'lucide-react';

export default function CheckoutSuccess() {
  const { order_number } = useSearch({ from: '/checkout/succes' });

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white p-8 shadow-sm rounded-sm text-center">
        <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-emerald-500" />
        </div>
        
        <h1 className="text-3xl font-bold text-slate-900 mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
          Commande confirmée !
        </h1>
        <p className="text-slate-500 mb-8">
          Merci pour votre achat chez Parfume Pointe.
        </p>

        <div className="bg-slate-50 p-4 rounded-sm border border-slate-100 mb-8 text-left">
          <div className="flex items-center gap-3 mb-2">
            <Package className="w-5 h-5 text-amber-500" />
            <span className="font-semibold text-slate-900">Numéro de commande</span>
          </div>
          <p className="text-xl font-bold tracking-widest text-slate-900">{order_number || 'POINTE-XXXX'}</p>
        </div>

        <div className="space-y-4">
          <p className="text-sm text-slate-600 mb-6">
            Pour accélérer le traitement de votre commande ou si vous avez choisi le paiement via CashPlus/Wafacash, veuillez nous contacter sur WhatsApp avec votre numéro de commande.
          </p>

          <a 
            href={`https://wa.me/212765272677?text=Bonjour, je confirme ma commande ${order_number}`}
            target="_blank" rel="noopener noreferrer"
            className="w-full bg-emerald-500 text-white h-14 flex items-center justify-center font-bold uppercase tracking-widest text-sm hover:bg-emerald-600 transition-colors shadow-lg shadow-emerald-200"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            Confirmer sur WhatsApp
          </a>

          <Link 
            to="/catalogue" 
            className="w-full bg-white text-slate-900 border border-slate-200 h-14 flex items-center justify-center font-bold uppercase tracking-widest text-sm hover:bg-slate-50 transition-colors"
          >
            Continuer mes achats <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </div>
    </div>
  );
}
