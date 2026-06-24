import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { Mail, CheckCircle, ArrowLeft } from 'lucide-react';
import { api } from '../lib/api';
import { toast } from 'sonner';
import SEO from '../components/shared/SEO';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setIsLoading(true);
    try {
      await api.post('/auth/forgot-password', { email });
      setIsSuccess(true);
      toast.success('Lien de réinitialisation envoyé à votre email !');
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Erreur lors de l\'envoi du lien.';
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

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
            Mot de passe oublié ?
          </h2>
          <p className="mt-2 text-sm text-[#3A2A20]/70">
            Pas de panique. Nous allons vous envoyer un lien pour le réinitialiser.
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
              <h3 className="text-xl font-bold text-[#3A2A20] mb-2">Email envoyé !</h3>
              <p className="text-sm text-[#3A2A20]/70 mb-6">
                Vérifiez votre boîte mail <span className="font-semibold">{email}</span> pour le lien de réinitialisation.
              </p>
              <p className="text-xs text-[#3A2A20]/50">
                Si vous ne recevez pas d'email, vérifiez votre dossier spam.
              </p>
            </div>
          ) : (
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="email" className="block text-sm font-bold text-[#3A2A20]/70 uppercase tracking-wider mb-2">
                  Adresse email
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-[#3A2A20]/50" />
                  </div>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="block w-full pl-12 pr-4 py-4 border border-[#E8DCCB] rounded-full focus:ring-2 focus:ring-[#C9A74E] focus:border-transparent bg-[#F7F3EF] transition-all"
                    placeholder="votre@email.com"
                  />
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full flex justify-center py-4 px-4 border border-transparent rounded-full shadow-sm text-sm font-bold uppercase tracking-widest text-white bg-[#C9A74E] hover:bg-[#b89742] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#C9A74E] transition-all disabled:opacity-50"
                >
                  {isLoading ? 'Envoi en cours...' : 'Envoyer le lien'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
