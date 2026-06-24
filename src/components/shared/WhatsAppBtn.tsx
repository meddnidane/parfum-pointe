import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function WhatsAppBtn() {
  return (
    <motion.a
      href="https://wa.me/212765272677"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-50 flex items-center justify-center w-12 h-12 md:w-14 md:h-14 bg-emerald-500 text-white rounded-full shadow-lg hover:bg-emerald-600 transition-colors"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
    >
      <MessageCircle className="w-6 h-6 md:w-7 md:h-7" />
    </motion.a>
  );
}
