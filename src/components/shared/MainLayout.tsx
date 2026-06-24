import React from 'react';
import FreeShippingBanner from './FreeShippingBanner';
import Navbar from './Navbar';
import Footer from './Footer';
import WhatsAppBtn from './WhatsAppBtn';
import ProgressBar from './ProgressBar';

interface MainLayoutProps {
  children: React.ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-white text-slate-900" dir="ltr">
      <ProgressBar />
      <FreeShippingBanner />
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
      <WhatsAppBtn />
    </div>
  );
}
