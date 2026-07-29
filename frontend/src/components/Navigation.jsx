import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, User, ShoppingBag, Menu, X } from 'lucide-react';
import { HOME } from '@/constants/testIds';
import { useCart } from '@/context/CartContext';
import { BeeSVG } from './BeeSignature';

const NAV_LINKS = [
  { href: '#shop', label: 'Shop', testId: HOME.navShop },
  { href: '#story', label: 'Our Story', testId: HOME.navStory },
  { href: '#contact', label: 'Contact', testId: HOME.navContact },
];

export const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { count, setIsOpen } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      data-testid={HOME.nav}
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1], delay: 0.1 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${
        scrolled ? 'bg-[#F5EDDF]/92 backdrop-blur-md border-b border-black/5' : 'bg-transparent'
      }`}
    >
      <div className="max-w-[100rem] mx-auto px-6 md:px-10 py-5 md:py-6 flex items-center justify-between gap-6">
        {/* Left: Logo cluster */}
        <a href="#top" data-testid={HOME.navLogo} className="flex items-center gap-4 group">
          <span className="hidden md:block">
            <BeeSVG size={38} className="transition-transform duration-500 group-hover:rotate-[8deg]" />
          </span>
          <div className="leading-none">
            <div className="font-serif-editorial text-[20px] md:text-[22px] tracking-[0.02em] text-[#1A1A1A]">
              HONIQUE FARMS
            </div>
            <div className="hidden md:flex mt-1 gap-3 text-[10px] tracking-[0.24em] text-[#4A4A4A] font-medium">
              <span>HIVE TO HOME</span>
              <span className="text-[#C5A059]">·</span>
              <span>EST. 2024</span>
            </div>
          </div>
        </a>

        {/* Center: Nav */}
        <nav className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-testid={l.testId}
              className="nav-underline text-[12px] tracking-[0.24em] font-medium text-[#1A1A1A] uppercase"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Right: icons */}
        <div className="flex items-center gap-5">
          <button data-testid={HOME.navSearch} aria-label="Search" className="hidden sm:block text-[#1A1A1A] hover:text-[#C5A059] transition-colors duration-300">
            <Search className="w-[18px] h-[18px]" strokeWidth={1.4} />
          </button>
          <button data-testid={HOME.navAccount} aria-label="Account" className="hidden sm:block text-[#1A1A1A] hover:text-[#C5A059] transition-colors duration-300">
            <User className="w-[18px] h-[18px]" strokeWidth={1.4} />
          </button>
          <button
            data-testid={HOME.navBag}
            onClick={() => setIsOpen(true)}
            aria-label="Cart"
            className="relative text-[#1A1A1A] hover:text-[#C5A059] transition-colors duration-300"
          >
            <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.4} />
            {count > 0 && (
              <motion.span
                key={count}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="absolute -top-2 -right-2 min-w-[18px] h-[18px] px-1 flex items-center justify-center rounded-full bg-[#1A1A1A] text-[#F5EDDF] text-[10px] font-medium"
              >
                {count}
              </motion.span>
            )}
          </button>
          <button
            aria-label="Menu"
            className="md:hidden text-[#1A1A1A]"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="w-5 h-5" strokeWidth={1.5} /> : <Menu className="w-5 h-5" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.65, 0, 0.35, 1] }}
            className="md:hidden overflow-hidden bg-[#F5EDDF] border-t border-black/5"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm tracking-[0.22em] uppercase text-[#1A1A1A]"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
