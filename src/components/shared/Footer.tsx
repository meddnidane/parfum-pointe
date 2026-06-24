import { Link } from '@tanstack/react-router';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="md:col-span-1">
            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              PARFUME <span className="font-light text-slate-400">POINTE</span>
            </h2>
            <p className="text-sm leading-relaxed mb-6">
              L'élégance à portée de main. Découvrez notre collection de parfums exclusifs, de niche et décantés, sélectionnés pour le marché marocain.
            </p>
            <div className="text-sm">
              <p>📍 Casablanca, Maroc</p>
              <p className="mt-2">📞 0765 27 26 77</p>
            </div>
          </div>

          {/* Links 1 */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Boutique</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/catalogue" className="hover:text-amber-500 transition-colors">Tous les parfums</Link></li>
              <li><Link to="/collections/$slug" params={{ slug: '10ml-femmes' }} className="hover:text-amber-500 transition-colors">Décantés Femmes</Link></li>
              <li><Link to="/collections/$slug" params={{ slug: '10ml-hommes' }} className="hover:text-amber-500 transition-colors">Décantés Hommes</Link></li>
              <li><Link to="/collections/$slug" params={{ slug: 'niche' }} className="hover:text-amber-500 transition-colors">Collection Niche</Link></li>
              <li><Link to="/packs" className="hover:text-amber-500 transition-colors">Packs & Coffrets</Link></li>
            </ul>
          </div>

          {/* Links 2 */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Informations</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/suivi-commande" className="hover:text-amber-500 transition-colors">Suivi de commande</Link></li>
              <li><Link to="/contact" className="hover:text-amber-500 transition-colors">Contactez-nous</Link></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Livraison & Retours</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Conditions Générales</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Politique de confidentialité</a></li>
            </ul>
          </div>

          {/* Social & Newsletter */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Suivez-nous</h3>
            <p className="text-sm mb-4">Rejoignez nos 266K abonnés sur TikTok pour des conseils exclusifs.</p>
            <div className="flex space-x-4 mb-8">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-amber-600 hover:text-white transition-all">
                <span className="font-bold text-xs">TK</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-amber-600 hover:text-white transition-all">
                <span className="font-bold text-xs">IG</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
          <p>&copy; {new Date().getFullYear()} Parfume Pointe. Tous droits réservés.</p>
          <div className="flex space-x-4 mt-4 md:mt-0 text-slate-500">
            <span>Paiement sécurisé via CMI & CashPlus</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
