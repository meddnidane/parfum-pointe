import React, { useState } from 'react';
import { Mail, MapPin, MessageCircle, Send, Phone, Clock } from 'lucide-react';
import { api } from '../lib/api';
import SEO from '../components/shared/SEO';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      await api.post('/contact', formData);
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', message: '' });
      
      // WhatsApp Redirect
      const text = `Bonjour, c'est ${formData.name}. ${formData.message}`;
      const waUrl = `https://wa.me/212765272677?text=${encodeURIComponent(text)}`;
      window.open(waUrl, '_blank');
      
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <div className="bg-[#F7F3EF] min-h-screen pb-24">
      <SEO 
        title="Contactez-nous | Parfume Pointe" 
        description="Une question sur nos fragrances ? Notre équipe est à votre écoute pour vous conseiller."
      />

      {/* Hero Section with Background Image */}
      <div className="relative h-[40vh] md:h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=2000&q=80" 
            className="w-full h-full object-cover"
            alt="Perfume background"
          />
          <div className="absolute inset-0 bg-[#3A2A20]/60 backdrop-blur-[2px]"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#C9A74E]/20 text-[#C9A74E] text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-6 border border-[#C9A74E]/30 backdrop-blur-md">
            À votre écoute
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight" style={{ fontFamily: 'Playfair Display, serif' }}>
            Contactez notre <br className="hidden md:block" /> maison de parfum
          </h1>
          <div className="w-24 h-px bg-[#C9A74E] mx-auto"></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Left Side: Contact Information Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-8 md:p-10 rounded-[2rem] shadow-xl shadow-[#3A2A20]/5 border border-[#C9A74E]/10">
              <h2 className="text-2xl font-bold text-[#3A2A20] mb-8" style={{ fontFamily: 'Playfair Display, serif' }}>
                Nos Coordonnées
              </h2>
              
              <div className="space-y-8">
                <div className="flex items-start gap-5 group">
                  <div className="w-14 h-14 bg-[#F7F3EF] rounded-2xl flex items-center justify-center flex-shrink-0 border border-[#C9A74E]/10 transition-colors group-hover:bg-[#C9A74E]/10">
                    <MessageCircle className="w-6 h-6 text-[#C9A74E]" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest font-bold text-[#3A2A20]/40 mb-1">WhatsApp Privilégié</p>
                    <p className="text-[#3A2A20] font-bold text-lg mb-1">0765 27 26 77</p>
                    <a href="https://wa.me/212765272677" target="_blank" rel="noreferrer" className="text-[#C9A74E] text-sm font-semibold hover:underline decoration-2 underline-offset-4">
                      Démarrer une discussion
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-5 group">
                  <div className="w-14 h-14 bg-[#F7F3EF] rounded-2xl flex items-center justify-center flex-shrink-0 border border-[#C9A74E]/10 transition-colors group-hover:bg-[#C9A74E]/10">
                    <Mail className="w-6 h-6 text-[#C9A74E]" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest font-bold text-[#3A2A20]/40 mb-1">Service Client</p>
                    <p className="text-[#3A2A20] font-bold text-lg mb-1">contact@parfumepointe.ma</p>
                    <a href="mailto:contact@parfumepointe.ma" className="text-[#C9A74E] text-sm font-semibold hover:underline decoration-2 underline-offset-4">
                      Nous envoyer un email
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-5 group">
                  <div className="w-14 h-14 bg-[#F7F3EF] rounded-2xl flex items-center justify-center flex-shrink-0 border border-[#C9A74E]/10 transition-colors group-hover:bg-[#C9A74E]/10">
                    <MapPin className="w-6 h-6 text-[#C9A74E]" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest font-bold text-[#3A2A20]/40 mb-1">Notre Maison</p>
                    <p className="text-[#3A2A20] font-bold text-lg mb-1">Casablanca, Maroc</p>
                    <p className="text-[#3A2A20]/60 text-sm leading-relaxed">Boutique physique en cours d'aménagement.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick WhatsApp CTA Card */}
            <div className="bg-[#3A2A20] p-8 rounded-[2rem] shadow-xl shadow-[#3A2A20]/20 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#C9A74E]/10 rounded-full -mr-16 -mt-16 blur-2xl transition-all duration-500 group-hover:scale-150"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 bg-emerald-500/20 rounded-full flex items-center justify-center">
                    <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
                  </div>
                  <p className="text-emerald-400 text-xs font-bold uppercase tracking-widest">Conseillers en ligne</p>
                </div>
                <h3 className="text-xl font-bold text-white mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>Besoin d'un conseil immédiat ?</h3>
                <p className="text-white/60 text-sm mb-6 leading-relaxed">Nos experts olfactifs vous répondent en moins de 15 minutes sur WhatsApp.</p>
                <a 
                  href="https://wa.me/212765272677" 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center justify-center w-full bg-[#C9A74E] text-white py-4 rounded-full font-bold uppercase tracking-widest text-[10px] hover:bg-white hover:text-[#3A2A20] transition-all duration-500"
                >
                  Ouvrir WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Right Side: Contact Form Card */}
          <div className="lg:col-span-7">
            <div className="bg-white p-8 md:p-12 rounded-[2rem] shadow-xl shadow-[#3A2A20]/5 border border-[#C9A74E]/10">
              <div className="mb-10">
                <h2 className="text-3xl font-bold text-[#3A2A20] mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Écrivez-nous
                </h2>
                <p className="text-[#3A2A20]/60 text-sm leading-relaxed">
                  Complétez ce formulaire et nous reviendrons vers vous dans les plus brefs délais pour sublimer votre expérience.
                </p>
              </div>
              
              {status === 'success' && (
                <div className="mb-8 p-5 bg-emerald-50 text-emerald-800 border border-emerald-100 rounded-2xl flex items-center gap-4">
                  <div className="w-10 h-10 bg-emerald-500 text-white rounded-full flex items-center justify-center flex-shrink-0">
                    <Send className="w-5 h-5" />
                  </div>
                  <p className="text-sm font-medium">Message envoyé avec succès ! Redirection vers WhatsApp...</p>
                </div>
              )}
              
              {status === 'error' && (
                <div className="mb-8 p-5 bg-rose-50 text-rose-800 border border-rose-100 rounded-2xl flex items-center gap-4">
                  <div className="w-10 h-10 bg-rose-500 text-white rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <p className="text-sm font-medium">Une erreur est survenue. Veuillez privilégier WhatsApp.</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="group">
                  <label className="block text-[10px] uppercase tracking-widest font-bold text-[#3A2A20]/40 mb-2 group-focus-within:text-[#C9A74E] transition-colors">Nom complet *</label>
                  <input 
                    required 
                    type="text" 
                    name="name" 
                    value={formData.name} 
                    onChange={handleChange} 
                    className="w-full bg-[#F7F3EF]/50 border border-[#F7F3EF] rounded-2xl px-6 py-4 focus:outline-none focus:border-[#C9A74E] focus:bg-white transition-all duration-300 placeholder:text-[#3A2A20]/20 text-[#3A2A20]" 
                    placeholder="Ex: Sarah Martin" 
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="group">
                    <label className="block text-[10px] uppercase tracking-widest font-bold text-[#3A2A20]/40 mb-2 group-focus-within:text-[#C9A74E] transition-colors">Email *</label>
                    <input 
                      required 
                      type="email" 
                      name="email" 
                      value={formData.email} 
                      onChange={handleChange} 
                      className="w-full bg-[#F7F3EF]/50 border border-[#F7F3EF] rounded-2xl px-6 py-4 focus:outline-none focus:border-[#C9A74E] focus:bg-white transition-all duration-300 placeholder:text-[#3A2A20]/20 text-[#3A2A20]" 
                      placeholder="votre@email.com" 
                    />
                  </div>
                  <div className="group">
                    <label className="block text-[10px] uppercase tracking-widest font-bold text-[#3A2A20]/40 mb-2 group-focus-within:text-[#C9A74E] transition-colors">Téléphone</label>
                    <input 
                      type="tel" 
                      name="phone" 
                      value={formData.phone} 
                      onChange={handleChange} 
                      className="w-full bg-[#F7F3EF]/50 border border-[#F7F3EF] rounded-2xl px-6 py-4 focus:outline-none focus:border-[#C9A74E] focus:bg-white transition-all duration-300 placeholder:text-[#3A2A20]/20 text-[#3A2A20]" 
                      placeholder="+212 6XX XX XX XX" 
                    />
                  </div>
                </div>

                <div className="group">
                  <label className="block text-[10px] uppercase tracking-widest font-bold text-[#3A2A20]/40 mb-2 group-focus-within:text-[#C9A74E] transition-colors">Votre message *</label>
                  <textarea 
                    required 
                    name="message" 
                    value={formData.message} 
                    onChange={handleChange} 
                    rows={5} 
                    className="w-full bg-[#F7F3EF]/50 border border-[#F7F3EF] rounded-2xl px-6 py-4 focus:outline-none focus:border-[#C9A74E] focus:bg-white transition-all duration-300 placeholder:text-[#3A2A20]/20 text-[#3A2A20] resize-none" 
                    placeholder="Comment pouvons-nous vous accompagner aujourd'hui ?"
                  ></textarea>
                </div>

                <div className="pt-4">
                  <button 
                    type="submit" 
                    disabled={status === 'loading'}
                    className="w-full bg-[#C9A74E] text-white h-16 rounded-full flex items-center justify-center font-bold uppercase tracking-widest text-xs hover:bg-[#3A2A20] transition-all duration-500 disabled:bg-[#3A2A20]/10 disabled:text-[#3A2A20]/30 shadow-xl shadow-[#C9A74E]/20 group/btn"
                  >
                    {status === 'loading' ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Envoi en cours...</span>
                      </div>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-3 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" /> 
                        Envoyer mon message
                      </>
                    )}
                  </button>
                </div>
                
                <p className="text-center text-[9px] text-[#3A2A20]/30 font-medium uppercase tracking-[0.2em]">
                  Vos données sont traitées avec le plus grand soin
                </p>
              </form>
            </div>
          </div>

        </div>
      </div>

      {/* Trust Badges / Info Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          <div className="text-center group">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm border border-[#C9A74E]/10 group-hover:border-[#C9A74E]/40 transition-colors">
              <Clock className="w-5 h-5 text-[#C9A74E]" />
            </div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#3A2A20]">Réponse rapide</p>
            <p className="text-[10px] text-[#3A2A20]/40 mt-1 uppercase">Moins de 12h</p>
          </div>
          <div className="text-center group">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm border border-[#C9A74E]/10 group-hover:border-[#C9A74E]/40 transition-colors">
              <Phone className="w-5 h-5 text-[#C9A74E]" />
            </div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#3A2A20]">Conseils pro</p>
            <p className="text-[10px] text-[#3A2A20]/40 mt-1 uppercase">Par nos experts</p>
          </div>
          <div className="text-center group">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm border border-[#C9A74E]/10 group-hover:border-[#C9A74E]/40 transition-colors">
              <MessageCircle className="w-5 h-5 text-[#C9A74E]" />
            </div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#3A2A20]">Suivi WhatsApp</p>
            <p className="text-[10px] text-[#3A2A20]/40 mt-1 uppercase">Direct & Humain</p>
          </div>
          <div className="text-center group">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm border border-[#C9A74E]/10 group-hover:border-[#C9A74E]/40 transition-colors">
              <Mail className="w-5 h-5 text-[#C9A74E]" />
            </div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#3A2A20]">Confidentialité</p>
            <p className="text-[10px] text-[#3A2A20]/40 mt-1 uppercase">100% Sécurisé</p>
          </div>
        </div>
      </div>
    </div>
  );
}
