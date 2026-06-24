import React, { useState } from 'react';
import { Mail, ArrowRight } from 'lucide-react';
import { api } from '../lib/api';

export default function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      await api.post('/newsletter', { email });
      setStatus('success');
      setEmail('');
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <div className="bg-slate-900 py-16 md:py-20 border-t border-slate-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Mail className="w-10 h-10 text-amber-500 mx-auto mb-6 opacity-80" />
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
          Rejoignez le Cercle Privilège
        </h2>
        <p className="text-slate-400 mb-8 max-w-2xl mx-auto">
          Inscrivez-vous à notre newsletter et recevez 10% de réduction sur votre première commande. Soyez les premiers informés de nos nouvelles créations et offres exclusives.
        </p>

        {status === 'success' ? (
          <div className="bg-emerald-900/50 border border-emerald-800 text-emerald-400 p-4 rounded-sm inline-block">
            Merci ! Votre inscription est confirmée. Surveillez votre boîte mail.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <input 
              type="email" 
              required 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Votre adresse email" 
              className="flex-1 bg-slate-800 border border-slate-700 text-white px-6 py-4 focus:outline-none focus:border-amber-500 placeholder-slate-500"
            />
            <button 
              type="submit" 
              disabled={status === 'loading'}
              className="bg-amber-500 text-slate-900 px-8 py-4 font-bold uppercase tracking-widest text-sm hover:bg-amber-400 transition-colors disabled:bg-slate-700 disabled:text-slate-500 flex items-center justify-center"
            >
              {status === 'loading' ? 'Patientez...' : <><span className="hidden sm:inline">S'inscrire</span> <ArrowRight className="w-4 h-4 sm:ml-2" /></>}
            </button>
          </form>
        )}
        {status === 'error' && <p className="text-rose-400 text-sm mt-3">Une erreur est survenue. Veuillez réessayer.</p>}
      </div>
    </div>
  );
}
