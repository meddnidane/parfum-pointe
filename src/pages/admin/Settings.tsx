import { useState, useEffect } from 'react';
import { Save, Store, Truck, CreditCard, Palette } from 'lucide-react';
import { toast } from 'sonner';

interface Settings {
  store_name: string;
  contact_email: string;
  phone: string;
  address: string;
  free_shipping_threshold: string;
  default_shipping_fee: string;
  cash_on_delivery_enabled: boolean;
  primary_color: string;
  logo_url: string;
}

const STORAGE_KEY = 'parfume-pointe-admin-settings';

const DEFAULT_SETTINGS: Settings = {
  store_name: 'PARFUME POINTE',
  contact_email: 'contact@parfumepointe.ma',
  phone: '+212 765 27 26 77',
  address: '123 Rue de la Parfumerie, Casablanca, Maroc',
  free_shipping_threshold: '500',
  default_shipping_fee: '50',
  cash_on_delivery_enabled: true,
  primary_color: '#C9A74E',
  logo_url: '',
};

export default function Settings() {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setSettings({ ...DEFAULT_SETTINGS, ...JSON.parse(saved) });
      } catch (e) {
        console.error('Failed to load settings', e);
      }
    }
  }, []);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
      toast.success('Paramètres enregistrés avec succès');
      setIsSaving(false);
    }, 600);
  };

  const handleChange = (field: keyof Settings, value: string | boolean) => {
    setSettings(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 mb-1">Paramètres</h1>
          <p className="text-slate-500 text-sm">Gérez les paramètres de votre boutique.</p>
        </div>
        <button
          onClick={handleSave}
          disabled={isSaving}
          className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 font-semibold hover:bg-slate-800 transition-colors rounded-sm text-sm disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          {isSaving ? 'Enregistrement...' : 'Enregistrer'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Store Information */}
        <div className="bg-white rounded-sm shadow-sm border border-slate-100 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-amber-50 rounded-sm flex items-center justify-center">
              <Store className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Informations boutique</h2>
              <p className="text-sm text-slate-500">Nom, contact et adresse</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-900 mb-1.5">Nom de la boutique</label>
              <input
                type="text"
                value={settings.store_name}
                onChange={(e) => handleChange('store_name', e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-sm focus:outline-none focus:border-slate-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-900 mb-1.5">Email de contact</label>
              <input
                type="email"
                value={settings.contact_email}
                onChange={(e) => handleChange('contact_email', e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-sm focus:outline-none focus:border-slate-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-900 mb-1.5">Téléphone</label>
              <input
                type="tel"
                value={settings.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-sm focus:outline-none focus:border-slate-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-900 mb-1.5">Adresse</label>
              <textarea
                rows={3}
                value={settings.address}
                onChange={(e) => handleChange('address', e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-sm focus:outline-none focus:border-slate-400"
              />
            </div>
          </div>
        </div>

        {/* Shipping Settings */}
        <div className="bg-white rounded-sm shadow-sm border border-slate-100 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-blue-50 rounded-sm flex items-center justify-center">
              <Truck className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Livraison</h2>
              <p className="text-sm text-slate-500">Seuil gratuit et frais</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-900 mb-1.5">Seuil livraison gratuite (DH)</label>
              <input
                type="number"
                value={settings.free_shipping_threshold}
                onChange={(e) => handleChange('free_shipping_threshold', e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-sm focus:outline-none focus:border-slate-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-900 mb-1.5">Frais de livraison par défaut (DH)</label>
              <input
                type="number"
                value={settings.default_shipping_fee}
                onChange={(e) => handleChange('default_shipping_fee', e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-sm focus:outline-none focus:border-slate-400"
              />
            </div>
          </div>
        </div>

        {/* Payment Settings */}
        <div className="bg-white rounded-sm shadow-sm border border-slate-100 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-emerald-50 rounded-sm flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Paiement</h2>
              <p className="text-sm text-slate-500">Méthodes de paiement</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-900">Paiement à la livraison</p>
                <p className="text-xs text-slate-500">Permettre le paiement cash à la livraison</p>
              </div>
              <button
                onClick={() => handleChange('cash_on_delivery_enabled', !settings.cash_on_delivery_enabled)}
                className={`w-12 h-6 rounded-full transition-colors relative ${
                  settings.cash_on_delivery_enabled ? 'bg-emerald-600' : 'bg-slate-200'
                }`}
              >
                <div
                  className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                    settings.cash_on_delivery_enabled ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <p className="text-sm font-medium text-slate-500 mb-2">Passerelles de paiement</p>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-sm">
                  <span className="text-sm text-slate-600">CMI (Caisse Marocaine Interbancaire)</span>
                  <span className="text-xs bg-slate-200 text-slate-600 px-2 py-0.5 rounded-sm">Bientôt</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-sm">
                  <span className="text-sm text-slate-600">Stripe</span>
                  <span className="text-xs bg-slate-200 text-slate-600 px-2 py-0.5 rounded-sm">Bientôt</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Branding */}
        <div className="bg-white rounded-sm shadow-sm border border-slate-100 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-rose-50 rounded-sm flex items-center justify-center">
              <Palette className="w-5 h-5 text-rose-600" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Identité visuelle</h2>
              <p className="text-sm text-slate-500">Couleurs et logo</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-900 mb-1.5">Couleur principale</label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={settings.primary_color}
                  onChange={(e) => handleChange('primary_color', e.target.value)}
                  className="w-12 h-10 rounded-sm border border-slate-200 cursor-pointer"
                />
                <input
                  type="text"
                  value={settings.primary_color}
                  onChange={(e) => handleChange('primary_color', e.target.value)}
                  className="flex-1 px-3 py-2 text-sm border border-slate-200 rounded-sm focus:outline-none focus:border-slate-400 font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-900 mb-1.5">URL du logo</label>
              <input
                type="url"
                value={settings.logo_url}
                onChange={(e) => handleChange('logo_url', e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-sm focus:outline-none focus:border-slate-400"
                placeholder="https://..."
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
