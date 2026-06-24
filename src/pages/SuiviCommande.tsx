import { useState } from 'react';
import { orderService } from '../services/orderService';
import SEO from '../components/shared/SEO';
import { 
  Package, 
  Truck, 
  CheckCircle, 
  Clock, 
  Mail, 
  Search, 
  CreditCard, 
  MapPin,
  Phone,
  User,
  MessageSquare,
  XCircle
} from 'lucide-react';

interface TrackedOrderItem {
  product_name: string;
  quantity: number;
  price: number;
  subtotal: number;
  image_url: string | null;
}

interface TrackedOrder {
  order_number: string;
  status: 'pending' | 'paid' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  total_price: number;
  created_at: string;
  payment_method: string;
  tracking_number: string | null;
  carrier: string | null;
  estimated_delivery: string | null;
  customer_name: string | null;
  phone: string | null;
  email: string | null;
  city: string | null;
  address: string | null;
  items: TrackedOrderItem[];
}

const formatPrice = (value: unknown): string => {
  const number = Number(value || 0);
  return `${number.toFixed(2)} DH`;
};

export default function SuiviCommande() {
  const [orderNumber, setOrderNumber] = useState('');
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [order, setOrder] = useState<TrackedOrder | null>(null);

  const statusSteps = [
    { key: 'pending', label: 'Commande reçue', icon: Package },
    { key: 'paid', label: 'Paiement confirmé', icon: CheckCircle },
    { key: 'processing', label: 'En préparation', icon: Clock },
    { key: 'shipped', label: 'Expédiée', icon: Truck },
    { key: 'delivered', label: 'Livrée', icon: CheckCircle },
  ];

  const getCurrentStepIndex = (status: string) => {
    if (status === 'cancelled') return -1;
    return statusSteps.findIndex(step => step.key === status);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setOrder(null);

    try {
      const result = await orderService.trackOrder(orderNumber, email);
      if (result.success) {
        setOrder(result.data);
      }
    } catch (err: any) {
      if (err.response?.status === 404) {
        setError('Commande introuvable');
      } else {
        setError('Une erreur est survenue, veuillez réessayer');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const getWhatsAppLink = () => {
    const message = `Bonjour, j’ai une question concernant ma commande ${order?.order_number}`;
    return `https://wa.me/212765272677?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="min-h-screen bg-[#F7F3EF] pt-24 pb-16">
      <SEO title="Suivi Commande | Parfume Pointe" description="Suivez votre commande Parfume Pointe" />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-[#3A2A20] mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Suivi de Commande
          </h1>
          <p className="text-[#3A2A20]/70">Suivez l'avancement de votre commande en quelques clics</p>
        </div>

        {!order ? (
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#E8DCCB]/50">
            {error && (
              <div className="mb-8 bg-rose-50 border border-rose-200 rounded-xl p-6 flex items-start gap-4">
                <XCircle className="w-6 h-6 text-rose-500 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-lg font-bold text-[#3A2A20] mb-1">Commande introuvable</h3>
                  <p className="text-rose-600">Veuillez vérifier votre numéro de commande et votre email.</p>
                </div>
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-[#3A2A20] uppercase tracking-[0.2em] mb-3">
                  Numéro de commande
                </label>
                <div className="relative">
                  <Package className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#3A2A20]/50" />
                  <input
                    type="text"
                    value={orderNumber}
                    onChange={(e) => setOrderNumber(e.target.value)}
                    placeholder="Ex: POINTE-20240515-ABCD"
                    className="w-full pl-14 pr-6 py-5 rounded-full border border-[#E8DCCB] bg-[#F7F3EF] focus:outline-none focus:border-[#C9A74E] focus:bg-white transition-all duration-300"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-[#3A2A20] uppercase tracking-[0.2em] mb-3">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#3A2A20]/50" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="votre@email.com"
                    className="w-full pl-14 pr-6 py-5 rounded-full border border-[#E8DCCB] bg-[#F7F3EF] focus:outline-none focus:border-[#C9A74E] focus:bg-white transition-all duration-300"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-[#C9A74E] text-white px-12 py-5 rounded-full font-bold uppercase tracking-[0.2em] text-[11px] hover:bg-[#3A2A20] transition-all duration-500 disabled:opacity-50 flex items-center justify-center gap-3 shadow-lg shadow-[#C9A74E]/20"
              >
                {isLoading ? (
                  <span>Recherche...</span>
                ) : (
                  <>
                    <Search className="w-4 h-4" />
                    Suivre ma commande
                  </>
                )}
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Order Header */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#E8DCCB]/50">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                  <p className="text-[#C9A74E] font-bold tracking-[0.3em] uppercase text-[10px] mb-3">
                    Commande
                  </p>
                  <h2 className="text-2xl md:text-3xl font-bold text-[#3A2A20] mb-2">{order.order_number}</h2>
                  <p className="text-[#3A2A20]/60 text-sm">
                    {new Date(order.created_at).toLocaleDateString('fr-FR', {
                      weekday: 'long',
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[#C9A74E] font-bold tracking-[0.3em] uppercase text-[10px] mb-2">
                    Total
                  </p>
                  <p className="text-3xl md:text-4xl font-bold text-[#3A2A20]">{formatPrice(order.total_price)}</p>
                </div>
              </div>
            </div>

            {/* Status Timeline */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#E8DCCB]/50">
              <h3 className="text-xl font-bold text-[#3A2A20] mb-8">État de la commande</h3>
              
              {order.status === 'cancelled' ? (
                <div className="bg-rose-50 border border-rose-200 rounded-xl p-8 text-center">
                  <XCircle className="w-16 h-16 text-rose-500 mx-auto mb-4" />
                  <h4 className="text-xl font-bold text-[#3A2A20] mb-2">Commande annulée</h4>
                  <p className="text-rose-600">Votre commande a été annulée.</p>
                </div>
              ) : (
                <div className="relative">
                  <div className="flex justify-between items-start">
                    {statusSteps.map((step, index) => {
                      const isCompleted = index <= getCurrentStepIndex(order.status);
                      const isCurrent = step.key === order.status;
                      const Icon = step.icon;

                      return (
                        <div key={step.key} className="flex flex-col items-center flex-1 max-w-[120px]">
                          <div
                            className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 z-10 ${
                              isCompleted
                                ? isCurrent
                                  ? 'bg-[#C9A74E] text-white shadow-lg shadow-[#C9A74E]/30 scale-110'
                                  : 'bg-emerald-500 text-white shadow-lg'
                                : 'bg-[#F7F3EF] text-[#3A2A20]/30'
                            }`}
                          >
                            <Icon className="w-5 h-5" />
                          </div>
                          <p
                            className={`mt-4 text-xs font-bold uppercase tracking-[0.2em] text-center ${
                              isCompleted ? 'text-[#3A2A20]' : 'text-[#3A2A20]/40'
                            }`}
                          >
                            {step.label}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                  <div className="absolute top-6 left-6 right-6 h-0.5 bg-[#E8DCCB] -z-0 hidden md:block">
                    <div
                      className="h-full bg-emerald-500 transition-all duration-1000"
                      style={{
                        width: `${Math.max(0, (getCurrentStepIndex(order.status) / (statusSteps.length - 1)) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Tracking & Carrier */}
            {(order.status === 'shipped' || order.status === 'delivered') && (
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#E8DCCB]/50">
                <h3 className="text-xl font-bold text-[#3A2A20] mb-6 flex items-center gap-2">
                  <Truck className="w-5 h-5 text-[#C9A74E]" />
                  Expédition
                </h3>
                <div className="grid md:grid-cols-3 gap-6">
                  {order.tracking_number && (
                    <div className="p-6 bg-[#F7F3EF] rounded-xl">
                      <p className="text-[#3A2A20]/60 text-xs uppercase tracking-[0.2em] mb-2">Numéro de suivi</p>
                      <p className="font-bold text-[#3A2A20] font-mono">{order.tracking_number}</p>
                    </div>
                  )}
                  {order.carrier && (
                    <div className="p-6 bg-[#F7F3EF] rounded-xl">
                      <p className="text-[#3A2A20]/60 text-xs uppercase tracking-[0.2em] mb-2">Transporteur</p>
                      <p className="font-bold text-[#3A2A20]">{order.carrier}</p>
                    </div>
                  )}
                  {order.estimated_delivery && (
                    <div className="p-6 bg-[#F7F3EF] rounded-xl">
                      <p className="text-[#3A2A20]/60 text-xs uppercase tracking-[0.2em] mb-2">Livraison estimée</p>
                      <p className="font-bold text-[#3A2A20]">
                        {new Date(order.estimated_delivery).toLocaleDateString('fr-FR', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                        })}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Customer & Order Details */}
            <div className="grid md:grid-cols-2 gap-8">
              {/* Customer Info */}
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#E8DCCB]/50">
                <h3 className="text-xl font-bold text-[#3A2A20] mb-6 flex items-center gap-2">
                  <User className="w-5 h-5 text-[#C9A74E]" />
                  Informations client
                </h3>
                <div className="space-y-5">
                  {order.customer_name && (
                    <div className="flex items-start gap-3">
                      <User className="w-4 h-4 text-[#3A2A20]/40 mt-0.5" />
                      <div>
                        <p className="text-[#3A2A20]/60 text-xs uppercase tracking-[0.2em]">Nom</p>
                        <p className="font-medium text-[#3A2A20]">{order.customer_name}</p>
                      </div>
                    </div>
                  )}
                  {order.phone && (
                    <div className="flex items-start gap-3">
                      <Phone className="w-4 h-4 text-[#3A2A20]/40 mt-0.5" />
                      <div>
                        <p className="text-[#3A2A20]/60 text-xs uppercase tracking-[0.2em]">Téléphone</p>
                        <p className="font-medium text-[#3A2A20]">{order.phone}</p>
                      </div>
                    </div>
                  )}
                  {order.email && (
                    <div className="flex items-start gap-3">
                      <Mail className="w-4 h-4 text-[#3A2A20]/40 mt-0.5" />
                      <div>
                        <p className="text-[#3A2A20]/60 text-xs uppercase tracking-[0.2em]">Email</p>
                        <p className="font-medium text-[#3A2A20]">{order.email}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Shipping & Payment */}
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#E8DCCB]/50">
                <h3 className="text-xl font-bold text-[#3A2A20] mb-6 flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-[#C9A74E]" />
                  Détails de la commande
                </h3>
                <div className="space-y-5">
                  {order.address && (
                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-[#3A2A20]/40 mt-0.5" />
                      <div>
                        <p className="text-[#3A2A20]/60 text-xs uppercase tracking-[0.2em]">Adresse</p>
                        <p className="font-medium text-[#3A2A20]">{order.address}</p>
                        {order.city && <p className="font-medium text-[#3A2A20]">{order.city}</p>}
                      </div>
                    </div>
                  )}
                  <div className="flex items-start gap-3">
                    <CreditCard className="w-4 h-4 text-[#3A2A20]/40 mt-0.5" />
                    <div>
                      <p className="text-[#3A2A20]/60 text-xs uppercase tracking-[0.2em]">Méthode de paiement</p>
                      <p className="font-medium text-[#3A2A20] capitalize">{order.payment_method}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Order Items */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#E8DCCB]/50">
              <h3 className="text-xl font-bold text-[#3A2A20] mb-6">Produits commandés</h3>
              <div className="space-y-4">
                {order.items.map((item, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 bg-[#F7F3EF] rounded-xl">
                    <div className="w-20 h-20 bg-white rounded-xl overflow-hidden flex-shrink-0 border border-[#E8DCCB]">
                      {item.image_url ? (
                        <img
                          src={item.image_url}
                          alt={item.product_name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[#3A2A20]/30">
                          <Package className="w-8 h-8" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-[#3A2A20]">{item.product_name}</p>
                      <p className="text-[#3A2A20]/60 text-sm">
                        {item.quantity} × {formatPrice(item.price)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-[#3A2A20]">{formatPrice(item.subtotal)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Support Button */}
            <div className="text-center">
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#25D366] text-white px-10 py-4 rounded-full font-bold uppercase tracking-[0.2em] text-[11px] hover:bg-[#128C7E] transition-all duration-300 shadow-lg"
              >
                <MessageSquare className="w-4 h-4" />
                Contacter le support
              </a>
            </div>

            {/* Back to Search */}
            <div className="text-center">
              <button
                onClick={() => setOrder(null)}
                className="text-[#C9A74E] font-bold uppercase tracking-[0.2em] text-[11px] hover:text-[#3A2A20] transition-colors"
              >
                Suivre une autre commande
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
