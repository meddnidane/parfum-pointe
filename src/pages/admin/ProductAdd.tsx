import React, { useState } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { ArrowLeft, Save, Image as ImageIcon } from 'lucide-react';

export default function ProductAdd() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log("Produit ajouté");
      setIsSubmitting(false);
      navigate({ to: '/admin/produits' });
    }, 1000);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/admin/produits" className="p-2 bg-white border border-slate-200 rounded-sm hover:bg-slate-50 transition-colors">
            <ArrowLeft className="w-5 h-5 text-slate-600" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 mb-1">Ajouter un parfum</h1>
            <p className="text-slate-500 text-sm">Créez une nouvelle fiche produit dans le catalogue.</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Main Info (Left Column) */}
          <div className="md:col-span-2 space-y-6">
            <div className="bg-white p-6 rounded-sm shadow-sm border border-slate-100">
              <h2 className="text-lg font-bold text-slate-900 mb-4 border-b border-slate-100 pb-2">Informations Générales</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Nom du parfum *</label>
                  <input required type="text" placeholder="Ex: Erba Pura" className="w-full border border-slate-200 px-4 py-2 focus:outline-none focus:border-amber-500 rounded-sm" />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Marque *</label>
                    <input required type="text" placeholder="Ex: Xerjoff" className="w-full border border-slate-200 px-4 py-2 focus:outline-none focus:border-amber-500 rounded-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Genre</label>
                    <select className="w-full border border-slate-200 px-4 py-2 focus:outline-none focus:border-amber-500 rounded-sm">
                      <option>Unisex</option>
                      <option>Hommes</option>
                      <option>Femmes</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                  <textarea rows={4} className="w-full border border-slate-200 px-4 py-2 focus:outline-none focus:border-amber-500 rounded-sm resize-none"></textarea>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-sm shadow-sm border border-slate-100">
              <h2 className="text-lg font-bold text-slate-900 mb-4 border-b border-slate-100 pb-2">Notes Olfactives</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Notes de Tête (séparées par des virgules)</label>
                  <input type="text" placeholder="Orange, Citron..." className="w-full border border-slate-200 px-4 py-2 focus:outline-none focus:border-amber-500 rounded-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Notes de Cœur</label>
                  <input type="text" placeholder="Fruits..." className="w-full border border-slate-200 px-4 py-2 focus:outline-none focus:border-amber-500 rounded-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Notes de Fond</label>
                  <input type="text" placeholder="Musc, Ambre..." className="w-full border border-slate-200 px-4 py-2 focus:outline-none focus:border-amber-500 rounded-sm" />
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar Info (Right Column) */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-sm shadow-sm border border-slate-100">
              <h2 className="text-lg font-bold text-slate-900 mb-4 border-b border-slate-100 pb-2">Prix & Inventaire</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Prix (DH) *</label>
                  <input required type="number" min="0" step="1" className="w-full border border-slate-200 px-4 py-2 focus:outline-none focus:border-amber-500 rounded-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Prix Promo (DH)</label>
                  <input type="number" min="0" step="1" className="w-full border border-slate-200 px-4 py-2 focus:outline-none focus:border-amber-500 rounded-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Stock *</label>
                  <input required type="number" min="0" step="1" className="w-full border border-slate-200 px-4 py-2 focus:outline-none focus:border-amber-500 rounded-sm" />
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-sm shadow-sm border border-slate-100">
              <h2 className="text-lg font-bold text-slate-900 mb-4 border-b border-slate-100 pb-2">Organisation</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Collection *</label>
                  <select className="w-full border border-slate-200 px-4 py-2 focus:outline-none focus:border-amber-500 rounded-sm">
                    <option>Décantés 10ml</option>
                    <option>Décantés 5ml</option>
                    <option>Parfums Complets</option>
                    <option>Collection Niche</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Volume</label>
                  <input type="text" placeholder="10ml" className="w-full border border-slate-200 px-4 py-2 focus:outline-none focus:border-amber-500 rounded-sm" />
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-sm shadow-sm border border-slate-100">
              <h2 className="text-lg font-bold text-slate-900 mb-4 border-b border-slate-100 pb-2">Média</h2>
              <div className="border-2 border-dashed border-slate-200 rounded-sm p-6 flex flex-col items-center justify-center text-center hover:bg-slate-50 transition-colors cursor-pointer">
                <div className="p-3 bg-slate-100 rounded-full mb-3">
                  <ImageIcon className="w-6 h-6 text-slate-500" />
                </div>
                <p className="text-sm font-medium text-slate-900">Cliquez pour uploader</p>
                <p className="text-xs text-slate-500 mt-1">PNG, JPG, WEBP jusqu'à 2MB</p>
              </div>
            </div>
          </div>
        </div>

        {/* Form Actions */}
        <div className="flex items-center justify-end gap-4 border-t border-slate-200 pt-6">
          <Link to="/admin/produits" className="px-6 py-3 font-semibold text-slate-600 hover:text-slate-900">
            Annuler
          </Link>
          <button 
            type="submit" 
            disabled={isSubmitting}
            className="bg-slate-900 text-white px-8 py-3 font-semibold uppercase tracking-widest text-sm hover:bg-slate-800 transition-colors rounded-sm flex items-center gap-2 disabled:opacity-70"
          >
            <Save className="w-4 h-4" />
            {isSubmitting ? 'Enregistrement...' : 'Enregistrer le produit'}
          </button>
        </div>
      </form>
    </div>
  );
}
