import React, { useState } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { useAuthStore } from '../store/useAuthStore';
import { api } from '../lib/api';
import { AlertCircle } from 'lucide-react';

export default function Register() {
  const navigate = useNavigate();
  const { setAuth } = useAuthStore();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    password_confirmation: ''
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.password_confirmation) {
      return setError('Les mots de passe ne correspondent pas.');
    }

    setIsLoading(true);
    setError('');

    try {
      const response = await api.post('/auth/register', formData);
      setAuth(response.data.user, response.data.access_token);
      navigate({ to: '/compte' });
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erreur lors de l\'inscription.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white p-8 shadow-sm">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-slate-900" style={{ fontFamily: 'Playfair Display, serif' }}>
            Inscription
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Rejoignez Parfume Pointe
          </p>
        </div>

        {error && (
          <div className="bg-rose-50 text-rose-600 p-4 rounded-sm mb-6 flex items-center gap-2 text-sm">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <p>{error}</p>
          </div>
        )}

        <form className="space-y-4" onSubmit={handleRegister}>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Nom complet *</label>
            <input required type="text" name="name" value={formData.name} onChange={handleInputChange} className="w-full border border-slate-200 px-4 py-2 focus:outline-none focus:border-amber-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email *</label>
            <input required type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full border border-slate-200 px-4 py-2 focus:outline-none focus:border-amber-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Téléphone (Optionnel)</label>
            <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} className="w-full border border-slate-200 px-4 py-2 focus:outline-none focus:border-amber-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Mot de passe *</label>
            <input required type="password" name="password" value={formData.password} onChange={handleInputChange} className="w-full border border-slate-200 px-4 py-2 focus:outline-none focus:border-amber-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Confirmer le mot de passe *</label>
            <input required type="password" name="password_confirmation" value={formData.password_confirmation} onChange={handleInputChange} className="w-full border border-slate-200 px-4 py-2 focus:outline-none focus:border-amber-500" />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-slate-900 text-white h-12 flex items-center justify-center font-bold uppercase tracking-widest text-sm hover:bg-slate-800 transition-colors disabled:bg-slate-400 mt-6"
          >
            {isLoading ? 'Création...' : 'Créer mon compte'}
          </button>
        </form>

        <div className="mt-8 text-center text-sm">
          <span className="text-slate-600">Vous avez déjà un compte ?</span>{' '}
          <Link to="/connexion" className="text-amber-600 font-bold hover:underline">
            Se connecter
          </Link>
        </div>
      </div>
    </div>
  );
}
