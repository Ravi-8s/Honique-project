import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

const links = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/about', label: 'About' },
  { to: '/farm', label: 'Our Farm' },
  { to: '/contact', label: 'Contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { setIsOpen, count } = useCart();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  return (
    <>
      <motion.header
        data-testid="site-navbar"
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-500 ${scrolled ? 'backdrop-blur-xl bg-cream/70 border-b border-black/5' : 'bg-transparent'}`}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
          <Link to="/" data-testid="logo-home-link" className="flex items-center gap-2 group">
            <span className="font-serif italic text-[26px] leading-none tracking-tight">Honique</span>
            <span className="hidden md:inline w-1 h-1 rounded-full bg-amber" />
            <span className="hidden md:inline text-[10px] uppercase tracking-[0.28em] text-ink-soft">Farms · Est. 1974</span>
          </Link>

          <nav className="hidden md:flex items-center gap-9">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                data-testid={`nav-link-${l.label.toLowerCase().replace(/\s+/g,'-')}`}
                className={({ isActive }) => `relative text-[13px] uppercase tracking-[0.24em] transition-colors duration-300 ${isActive ? 'text-ink' : 'text-ink-soft hover:text-ink'}`}
              >
                {({ isActive }) => (
                  <>
                    <span>{l.label}</span>
                    <span className={`absolute left-0 -bottom-1.5 h-[1px] bg-ink transition-all duration-500 ${isActive ? 'w-full' : 'w-0'}`} />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              data-testid="cart-drawer-trigger"
              aria-label="Open cart"
              onClick={() => setIsOpen(true)}
              className="relative h-11 px-4 rounded-full border border-ink/15 hover:border-ink transition-colors duration-300 flex items-center gap-2 text-[12px] uppercase tracking-[0.24em]"
            >
              <ShoppingBag size={15} strokeWidth={1.5} />
              <span className="hidden sm:inline">Cart</span>
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.6, opacity: 0 }}
                    data-testid="cart-count-badge"
                    className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-ink text-cream text-[10px] font-medium flex items-center justify-center"
                  >{count}</motion.span>
                )}
              </AnimatePresence>
            </button>
            <button
              data-testid="mobile-menu-toggle"
              aria-label="Toggle menu"
              className="md:hidden h-11 w-11 rounded-full border border-ink/15 flex items-center justify-center"
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? <X size={18} strokeWidth={1.5}/> : <Menu size={18} strokeWidth={1.5}/>}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 md:hidden bg-cream/95 backdrop-blur-xl pt-24 px-8"
            data-testid="mobile-menu"
          >
            <ul className="flex flex-col gap-8">
              {links.map((l, i) => (
                <motion.li
                  key={l.to}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1, transition: { delay: 0.05 * i, duration: 0.5 } }}
                >
                  <Link to={l.to} className="font-serif text-5xl italic tracking-tight">{l.label}</Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
