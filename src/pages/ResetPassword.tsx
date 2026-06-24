import { useState } from 'react';
import { Link, useNavigate, useSearch } from '@tanstack/react-router';
import { Lock, CheckCircle, ArrowLeft } from 'lucide-react';
import { api } from '../lib/api';
import { toast } from 'sonner';
import SEO from '../components/shared/SEO';

export default function ResetPassword() {
  const search = useSearch({ from: '/mot-de-passe/reset' });
  const navigate = useNavigate();
  
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const token = search.token as string;
  const email = search.email as string;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!password || !passwordConfirmation) {
      toast.error('Veuillez remplir tous les champs.');
      return;
    }

    if (password.length < 8) {
      toast.error('Le mot de passe doit contenir au moins 8 caractères.');
      return;
    }

    if (password !== passwordConfirmation) {
      toast.error('Les mots de passe ne correspondent pas.');
      return;
    }

    if (!token || !email) {
      toast.error('Lien invalide ou expiré.');
      return;
    }

    setIsLoading(true);
    try {
      await api.post('/auth/reset-password', {
        token,
        email,
        password,
        password_confirmation: passwordConfirmation,
      });
      
      setIsSuccess(true);
      toast.success('Mot de passe réinitialisé avec succès !');
      
      setTimeout(() => {
        navigate({ to: '/connexion' });
      }, 2000);
      
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || err.response?.data?.errors?.email?.[0] || 'Erreur lors de la réinitialisation.';
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  if (!token || !email) {
    return (
      <div className="min-h-screen bg-[#F7F3EF] flex flex-col justify-center py-12 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
          <h2 className="text-2xl font-bold text-[#3A2A20]" style={{ fontFamily: 'Playfair Display, serif' }}>
            Lien invalide
          </h2>
          <p className="mt-2 text-sm text-[#3A2A20]/70 mb-6">
            Ce lien de réinitialisation est invalide ou a expiré.
          </p>
          <Link to="/mot-de-passe/oublie" className="text-[#C9A74E] font-bold hover:underline">
            Demander un nouveau lien
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F3EF] flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <SEO title="Réinitialiser votre mot de passe | Parfume Pointe" />
      
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Link to="/connexion" className="inline-flex items-center text-sm text-[#3A2A20]/70 hover:text-[#C9A74E] transition-colors mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Retour à la connexion
        </Link>

        <div className="text-center">
          <h2 className="text-3xl font-bold text-[#3A2A20]" style={{ fontFamily: 'Playfair Display, serif' }}>
            Nouveau mot de passe
          </h2>
          <p className="mt-2 text-sm text-[#3A2A20]/70">
            Choisissez un nouveau mot de passe sécurisé.
          </p>
        </div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-6 shadow-xl border border-[#E8DCCB]/50 rounded-[2rem]">
          {isSuccess ? (
            <div className="text-center py-6">
              <div className="mx-auto w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-[#3A2A20] mb-2">Succès !</h3>
              <p className="text-sm text-[#3A2A20]/70">
                Votre mot de passe a été mis à jour. Redirection vers la connexion...
              </p>
            </div>
          ) : (
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="password" className="block text-sm font-bold text-[#3A2A20]/70 uppercase tracking-wider mb-2">
                  Nouveau mot de passe
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-[#3A2A20]/50" />
                  </div>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="block w-full pl-12 pr-4 py-4 border border-[#E8DCCB] rounded-full focus:ring-2 focus:ring-[#C9A74E] focus:border-transparent bg-[#F7F3EF] transition-all"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password_confirmation" className="block text-sm font-bold text-[#3A2A20]/70 uppercase tracking-wider mb-2">
                  Confirmer le mot de passe
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-[#3A2A20]/50" />
                  </div>
                  <input
                    id="password_confirmation"
                    name="password_confirmation"
                    type="password"
                    required
                    value={passwordConfirmation}
                    onChange={(e) => setPasswordConfirmation(e.target.value)}
                    className="block w-full pl-12 pr-4 py-4 border border-[#E8DCCB] rounded-full focus:ring-2 focus:ring-[#C9A74E] focus:border-transparent bg-[#F7F3EF] transition-all"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full flex justify-center py-4 px-4 border border-transparent rounded-full shadow-sm text-sm font-bold uppercase tracking-widest text-white bg-[#C9A74E] hover:bg-[#b89742] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#C9A74E] transition-all disabled:opacity-50"
                >
                  {isLoading ? 'Réinitialisation...' : 'Réinitialiser le mot de passe'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
