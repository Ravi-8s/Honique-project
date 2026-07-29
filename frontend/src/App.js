import React from 'react';
import '@/App.css';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Toaster } from 'sonner';

import SmoothScroll from '@/components/SmoothScroll';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import { CartProvider } from '@/context/CartContext';

import Home from '@/pages/Home';
import Shop from '@/pages/Shop';
import ProductDetail from '@/pages/ProductDetail';
import About from '@/pages/About';
import Farm from '@/pages/Farm';
import Contact from '@/pages/Contact';
import Checkout from '@/pages/Checkout';

const pageVariants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.2, 0.8, 0.2, 1] } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.4, ease: [0.2, 0.8, 0.2, 1] } },
};

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit"><Home /></motion.div>} />
        <Route path="/shop" element={<motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit"><Shop /></motion.div>} />
        <Route path="/shop/:id" element={<motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit"><ProductDetail /></motion.div>} />
        <Route path="/about" element={<motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit"><About /></motion.div>} />
        <Route path="/farm" element={<motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit"><Farm /></motion.div>} />
        <Route path="/contact" element={<motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit"><Contact /></motion.div>} />
        <Route path="/checkout" element={<motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit"><Checkout /></motion.div>} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <div className="App grain">
      <BrowserRouter>
        <CartProvider>
          <SmoothScroll>
            <Navbar />
            <AnimatedRoutes />
            <Footer />
            <CartDrawer />
          </SmoothScroll>
          <Toaster
            position="bottom-center"
            toastOptions={{
              style: {
                background: '#1A1C19',
                color: '#FAF9F6',
                border: '1px solid rgba(255,255,255,0.06)',
                fontFamily: 'Outfit, sans-serif',
                letterSpacing: '0.02em',
              },
            }}
          />
        </CartProvider>
      </BrowserRouter>
    </div>
  );
}

export default App;
