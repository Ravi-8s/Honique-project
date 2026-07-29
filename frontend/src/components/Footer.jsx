import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer data-testid="site-footer" className="relative bg-ink text-cream/90 pt-24 md:pt-32 pb-10 overflow-hidden">
      <div aria-hidden className="absolute -top-20 -left-20 w-[500px] h-[500px] rounded-full opacity-20 blur-3xl" style={{ background: 'radial-gradient(circle, #C59B27 0%, transparent 70%)' }}/>
      <div className="relative max-w-[1440px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-12 gap-10 pb-16 md:pb-24 border-b border-cream/10">
          <div className="col-span-12 md:col-span-6">
            <p className="text-[10px] uppercase tracking-[0.32em] text-cream/50 mb-6">Honique · Since 1974</p>
            <h3 className="font-serif-display text-6xl md:text-8xl leading-[0.95]">
              Slow honey<br /><span className="italic text-amber-soft">from a small meadow.</span>
            </h3>
          </div>
          <div className="col-span-6 md:col-span-2">
            <p className="text-[10px] uppercase tracking-[0.28em] text-cream/50 mb-5">Shop</p>
            <ul className="space-y-3 text-sm">
              <li><Link to="/shop" className="hover:text-amber-soft transition-colors">All jars</Link></li>
              <li><Link to="/shop?cat=Honey" className="hover:text-amber-soft transition-colors">Honey</Link></li>
              <li><Link to="/shop?cat=Sets" className="hover:text-amber-soft transition-colors">Gifts</Link></li>
              <li><Link to="/shop?cat=Home" className="hover:text-amber-soft transition-colors">Home</Link></li>
            </ul>
          </div>
          <div className="col-span-6 md:col-span-2">
            <p className="text-[10px] uppercase tracking-[0.28em] text-cream/50 mb-5">Farm</p>
            <ul className="space-y-3 text-sm">
              <li><Link to="/about" className="hover:text-amber-soft transition-colors">About</Link></li>
              <li><Link to="/farm" className="hover:text-amber-soft transition-colors">Our process</Link></li>
              <li><Link to="/contact" className="hover:text-amber-soft transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div className="col-span-12 md:col-span-2">
            <p className="text-[10px] uppercase tracking-[0.28em] text-cream/50 mb-5">Address</p>
            <address className="not-italic text-sm leading-relaxed text-cream/70">
              N° 12 Meadow Lane<br />Vale of Bramley<br />OX7 · United Kingdom
            </address>
            <div className="mt-6 flex gap-3">
              <a href="#" aria-label="Instagram" className="h-10 w-10 rounded-full border border-cream/20 flex items-center justify-center hover:border-amber-soft hover:text-amber-soft transition-colors"><Instagram size={15} strokeWidth={1.5}/></a>
              <a href="#" aria-label="Facebook" className="h-10 w-10 rounded-full border border-cream/20 flex items-center justify-center hover:border-amber-soft hover:text-amber-soft transition-colors"><Facebook size={15} strokeWidth={1.5}/></a>
              <a href="#" aria-label="YouTube" className="h-10 w-10 rounded-full border border-cream/20 flex items-center justify-center hover:border-amber-soft hover:text-amber-soft transition-colors"><Youtube size={15} strokeWidth={1.5}/></a>
            </div>
          </div>
        </div>
        <div className="pt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-[11px] uppercase tracking-[0.24em] text-cream/50">
          <p>© {new Date().getFullYear()} Honique Farms · Handmade in the meadow</p>
          <p>Raw · Unfiltered · Never blended</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
