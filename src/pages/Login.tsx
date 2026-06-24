import React, { useState } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { useAuthStore } from '../store/useAuthStore';
import { api } from '../lib/api';
import { ArrowRight } from 'lucide-react';
import { toast } from 'sonner';
import SEO from '../components/shared/SEO';

export default function Login() {
  const navigate = useNavigate();
  const { setAuth } = useAuthStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await api.post('/auth/login', { email, password });
      const user = response.data.user;
      
      setAuth(user, response.data.access_token);
      toast.success(`Bienvenue, ${user.name} !`);
      
      if (user?.role === 'admin') {
        navigate({ to: '/admin' });
      } else {
        navigate({ to: '/compte' });
      }
    } catch (err: any) {
      const message = err.response?.data?.message || 'Identifiants incorrects.';
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-white px-4 py-12">
      <SEO title="Connexion" description="Connectez-vous à votre compte Parfume Pointe pour gérer vos commandes." />
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-slate-900" style={{ fontFamily: 'Playfair Display, serif' }}>
            Connexion
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Accédez à votre compte Parfume Pointe
          </p>
        </div>

        <form className="space-y-6" onSubmit={handleLogin}>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-slate-200 px-4 py-2 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-sm font-medium text-slate-700">Mot de passe</label>
              <Link to="/mot-de-passe/oublie" className="text-xs text-amber-600 hover:text-amber-700 font-semibold">
                Mot de passe oublié ?
              </Link>
            </div>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-slate-200 px-4 py-2 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-slate-900 text-white h-12 flex items-center justify-center font-bold uppercase tracking-widest text-sm hover:bg-slate-800 transition-colors disabled:bg-slate-400"
          >
            {isLoading ? 'Connexion...' : 'Se connecter'}
          </button>
        </form>

        <div className="mt-8 relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-slate-500">Ou</span>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-slate-600 mb-4">Vous n'avez pas de compte ?</p>
          <Link
            to="/inscription"
            className="w-full border border-slate-900 text-slate-900 h-12 flex items-center justify-center font-bold uppercase tracking-widest text-sm hover:bg-slate-50 transition-colors"
          >
            Créer un compte <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>

        {/* Google OAuth Stub */}
        <button className="mt-4 w-full border border-slate-200 text-slate-700 h-12 flex items-center justify-center font-bold text-sm hover:bg-slate-50 transition-colors">
          <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5 mr-3" alt="Google" />
          Continuer avec Google
        </button>
      </div>
    </div>
  );
}
