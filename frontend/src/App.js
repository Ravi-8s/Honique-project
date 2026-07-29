import { useEffect } from 'react';
import '@/App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';

import { CartProvider } from '@/context/CartContext';
import { useLenis } from '@/hooks/useLenis';

import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import { FeaturedProducts } from '@/components/FeaturedProducts';
import { WhyHonique } from '@/components/WhyHonique';
import { Marquee } from '@/components/Marquee';
import { HiveToHome } from '@/components/HiveToHome';
import { PurityPromise } from '@/components/PurityPromise';
import { OurStory } from '@/components/OurStory';
import { Testimonials } from '@/components/Testimonials';
import { FAQ } from '@/components/FAQ';
import { Newsletter } from '@/components/Newsletter';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';

const HomePage = () => {
  useLenis();

  useEffect(() => {
    // Scroll to top on load for a clean signature moment
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <div className="App grain">
      <Navigation />
      <main>
        <Hero />
        <FeaturedProducts />
        <WhyHonique />
        <Marquee />
        <HiveToHome />
        <PurityPromise />
        <OurStory />
        <Testimonials />
        <FAQ />
        <Newsletter />
      </main>
      <Footer />
      <CartDrawer />
      <Toaster
        position="bottom-center"
        toastOptions={{
          style: {
            background: '#1A1A1A',
            color: '#F5EDDF',
            border: '1px solid rgba(197,160,89,0.35)',
            fontFamily: 'Outfit, sans-serif',
            fontSize: '13px',
            letterSpacing: '0.02em',
            borderRadius: '0',
          },
        }}
      />
    </div>
  );
};

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
