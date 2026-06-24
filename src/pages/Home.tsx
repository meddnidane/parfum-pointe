import { Link } from '@tanstack/react-router';
import { motion } from 'framer-motion';
import { Star, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import { useProducts } from '../hooks/useProducts';
import ProductCard from '../components/product/ProductCard';
import SEO from '../components/shared/SEO';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

export default function Home() {
  const { getProducts } = useProducts();
  const { data: productsData, isLoading } = getProducts();
  const products = Array.isArray(productsData) ? productsData : productsData?.data ?? [];
  const { getCollections } = useProducts();
  const { data: apiCollections } = getCollections();

  // For bestsellers, we'll just take the first 4 products for now
  const bestSellers = products.slice(0, 4);

  const displayCollections = apiCollections?.slice(0, 6).map((c: any) => ({
    title: c.name,
    image: c.image_url || "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=80",
    link: `/collections/${c.slug}`
  })) || [
    { title: "10 ML Femmes", image: "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&w=800&q=80", link: "/collections/10-ml-femmes" },
    { title: "10 ML Hommes", image: "https://images.unsplash.com/photo-1523293115678-efa807f45bc2?auto=format&fit=crop&w=800&q=80", link: "/collections/10-ml-hommes" },
    { title: "Pack Décantés Femmes", image: "https://images.unsplash.com/photo-1610461888750-10fda600b2ce?auto=format&fit=crop&w=800&q=80", link: "/packs/femmes" },
    { title: "Pack Décantés Hommes", image: "https://images.unsplash.com/photo-1592945403244-33df425f17ff?auto=format&fit=crop&w=800&q=80", link: "/packs/hommes" },
    { title: "Parfum Complet", image: "https://images.unsplash.com/photo-1541643600914-7caa31bf3374?auto=format&fit=crop&w=800&q=80", link: "/collections/complet" },
    { title: "Parfum Niche", image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=80", link: "/collections/niche" },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-beige">
      <SEO />
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
        <div className="absolute inset-0 z-0">
          <motion.img 
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 2.5, ease: "easeOut" }}
            src="https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=1600&q=80" 
            alt="Parfum de luxe" 
            className="w-full h-full object-cover"
          />
          {/* Enhanced Luxury Overlays for Readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/25 to-black/45" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/20" />
        </div>
        
        <div className="relative z-10 text-center px-3 sm:px-4 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="flex flex-col items-center backdrop-blur-[2px] py-8 sm:py-12 rounded-[2.5rem] sm:rounded-[3rem]"
          >
            {/* Luxury Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 }}
              className="mb-8 px-4 sm:px-6 py-1.5 sm:py-2 border border-[#C9A74E]/40 rounded-full bg-white/10 backdrop-blur-md shadow-xl"
            >
              <span className="text-[#C9A74E] font-bold tracking-[0.3em] uppercase text-[8px] sm:text-[10px] md:text-xs">
                Décants premium • Maison Parfume Pointe
              </span>
            </motion.div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-8xl font-bold text-white mb-6 sm:mb-8 leading-[1.1] tracking-tight">
              L'élégance en <br /> <span className="text-[#C9A74E] italic font-serif">format 10ml</span>
            </h1>

            {/* Gold Divider */}
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: "100px" }}
              transition={{ delay: 1, duration: 0.8 }}
              className="h-[1.5px] bg-[#C9A74E] mb-8 sm:mb-10"
            />

            <p className="text-white/90 max-w-xl sm:max-w-2xl mx-auto mb-10 sm:mb-14 text-sm sm:text-lg md:text-2xl leading-relaxed font-sans font-light tracking-wide">
              Découvrez des fragrances de prestige accessibles, soigneusement sélectionnées pour sublimer votre sillage.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full sm:w-auto">
              <Link 
                to="/catalogue" 
                className="bg-[#C9A74E] text-white px-8 sm:px-12 py-4 sm:py-5 rounded-full font-bold uppercase tracking-[0.2em] text-[10px] sm:text-[11px] hover:bg-white hover:text-[#3A2A20] transition-all duration-500 shadow-xl sm:shadow-2xl shadow-[#C9A74E]/30 min-w-[220px] sm:min-w-[260px] flex items-center justify-center"
              >
                Explorer la collection
              </Link>
              <Link 
                to="/packs" 
                className="bg-transparent border-2 border-white text-white px-8 sm:px-12 py-4 sm:py-5 rounded-full font-bold uppercase tracking-[0.2em] text-[10px] sm:text-[11px] hover:bg-white hover:text-[#3A2A20] transition-all duration-500 min-w-[220px] sm:min-w-[260px] flex items-center justify-center backdrop-blur-sm"
              >
                Nos coffrets cadeaux
              </Link>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        >
          <div className="w-6 h-10 border-2 border-gold/20 rounded-full flex justify-center p-1.5">
             <motion.div 
               animate={{ y: [0, 14, 0] }}
               transition={{ duration: 2, repeat: Infinity }}
               className="w-1 h-1 bg-gold rounded-full" 
             />
          </div>
        </motion.div>
      </section>

      {/* Best Sellers Section */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="text-center mb-24">
          <span className="text-gold font-bold tracking-[0.3em] uppercase text-[10px] mb-4 block">Inspirations</span>
          <h2 className="text-4xl md:text-5xl font-bold text-luxury-black mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            Nos Bestsellers
          </h2>
          <div className="w-20 h-[1.5px] bg-gold/30 mx-auto" />
        </div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {isLoading ? (
            [...Array(4)].map((_, i) => (
              <div key={i} className="animate-pulse flex flex-col bg-white rounded-2xl p-4 border border-beige-dark/50">
                <div className="aspect-[4/5] bg-beige/50 rounded-xl mb-6" />
                <div className="h-3 bg-beige/50 w-1/3 mx-auto mb-4" />
                <div className="h-5 bg-beige/50 w-3/4 mx-auto mb-4" />
                <div className="h-8 bg-beige/50 w-full rounded-full" />
              </div>
            ))
          ) : bestSellers.map((item: any) => (
            <motion.div key={item.id} variants={fadeIn}>
              <ProductCard product={item} />
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Categories Grid - Clean E-commerce Style */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-black uppercase tracking-tight mb-4">
              Collections
            </h2>
            <div className="w-16 h-1 bg-black mx-auto" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {displayCollections.length === 0 ? (
              <div className="col-span-full text-center py-16">
                <p className="text-slate-500 text-lg">Aucune collection disponible</p>
              </div>
            ) : (
              displayCollections.map((collection: any, index: number) => {
                const bgColors = ['bg-[#F3F4F6]', 'bg-[#F9FAFB]', 'bg-[#FDF2F8]'];
                const cardBg = bgColors[index % bgColors.length];

                return (
                  <Link 
                    key={index} 
                    to={collection.link}
                    className="group flex flex-col h-[480px] rounded-[28px] border border-gray-200 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
                  >
                    {/* Top: Image Area */}
                    <div className={`h-[340px] relative flex items-center justify-center p-8 ${cardBg}`}>
                      <img 
                        src={collection.image} 
                        alt={collection.title} 
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80';
                        }}
                        className="max-h-[260px] w-full object-contain transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>

                    {/* Bottom: Content Area */}
                    <div className="bg-[#EDEEF2] p-8 flex flex-col justify-center flex-1 border-t border-gray-200">
                      <h3 className="text-2xl font-black text-black uppercase tracking-tight flex items-center justify-between group-hover:text-gray-700 transition-colors">
                        {collection.title}
                        <span className="text-3xl transform transition-transform duration-300 group-hover:translate-x-2">→</span>
                      </h3>
                    </div>
                  </Link>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* Promotions / Banner */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="relative rounded-[2.5rem] bg-[#EAE4DF] overflow-hidden flex flex-col md:flex-row items-center border border-gold/10">
              <div className="flex-1 p-12 md:p-20 text-center md:text-left">
                <span className="text-gold font-bold tracking-widest uppercase text-[10px] mb-6 block">Offre Exclusive</span>
                <h2 className="text-4xl md:text-6xl font-bold text-luxury-black mb-8 leading-tight">
                  Le Pack Découverte <br /> <span className="text-white">à prix doux.</span>
                </h2>
                <p className="text-slate-600 mb-10 max-w-md leading-relaxed font-sans">
                  Profitez de notre sélection de 5 décantés de 10ml pour seulement 490 DH. La livraison est offerte.
                </p>
                <Link to="/packs" className="soft-button inline-block">
                  J'en profite
                </Link>
              </div>
              <div className="flex-1 h-[400px] md:h-[600px] w-full">
                 <img 
                   src="https://images.unsplash.com/photo-1541643600914-7caa31bf3374?auto=format&fit=crop&w=1000&q=80" 
                   alt="Promotion" 
                   className="w-full h-full object-cover"
                 />
              </div>
           </div>
        </div>
      </section>

      {/* Reassurance */}
      <section className="py-32 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { icon: Truck, title: "Livraison Douce", desc: "Expédition soignée partout au Maroc." },
              { icon: ShieldCheck, title: "Authenticité", desc: "100% original, certifié par nos experts." },
              { icon: RefreshCw, title: "Retours Faciles", desc: "Échange ou remboursement sous 7 jours." },
              { icon: Star, title: "Service Premium", desc: "Une équipe à votre écoute 7j/7." }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center group">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-8 shadow-sm transition-transform duration-500 group-hover:-translate-y-2 border border-gold/10">
                  <item.icon className="w-7 h-7 text-gold" strokeWidth={1.5} />
                </div>
                <h4 className="text-xs font-bold text-luxury-black uppercase tracking-[0.2em] mb-4 font-sans">{item.title}</h4>
                <p className="text-sm text-slate-400 leading-relaxed font-sans">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
