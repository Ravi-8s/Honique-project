import { motion } from 'framer-motion';
import { HOME } from '@/constants/testIds';
import { BeeSVG } from './BeeSignature';

export const Footer = () => {
  const year = new Date().getFullYear();
  const scrollTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="contact"
      data-testid={HOME.footer}
      className="relative bg-[#1A1A1A] text-[#F5EDDF] pt-24 md:pt-32 pb-10"
    >
      <div className="max-w-[100rem] mx-auto px-6 md:px-10">
        {/* Big editorial word */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1, ease: [0.65, 0, 0.35, 1] }}
          className="border-b border-[#F5EDDF]/15 pb-16"
        >
          <div className="flex items-center gap-4 mb-6">
            <BeeSVG size={38} />
            <span className="font-serif-editorial text-[24px] tracking-tight">Honique Farms</span>
          </div>
          <h3 className="font-serif-editorial text-[52px] sm:text-[80px] md:text-[110px] leading-[0.95] tracking-tighter">
            Hive to <span className="italic text-[#C5A059]">Home.</span>
          </h3>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mt-16 text-[13px]">
          <div>
            <div className="overline mb-4">Shop</div>
            <ul className="space-y-3 text-[#F5EDDF]/75">
              <li><a href="#shop" className="nav-underline">Wildflower Raw</a></li>
              <li><a href="#shop" className="nav-underline">Forest Honey</a></li>
              <li><a href="#shop" className="nav-underline">Gifting soon</a></li>
            </ul>
          </div>
          <div>
            <div className="overline mb-4">The Brand</div>
            <ul className="space-y-3 text-[#F5EDDF]/75">
              <li><a href="#story" className="nav-underline">Our Story</a></li>
              <li><a href="#journey" className="nav-underline">Hive to Home</a></li>
              <li><a href="#purity" className="nav-underline">The Promise</a></li>
            </ul>
          </div>
          <div>
            <div className="overline mb-4">Support</div>
            <ul className="space-y-3 text-[#F5EDDF]/75">
              <li><a href="#faq" className="nav-underline">FAQ</a></li>
              <li><a href="mailto:hello@honique.farm" className="nav-underline">Contact</a></li>
              <li><a href="#newsletter" className="nav-underline">Newsletter</a></li>
            </ul>
          </div>
          <div>
            <div className="overline mb-4">Say hello</div>
            <ul className="space-y-3 text-[#F5EDDF]/75">
              <li>hello@honique.farm</li>
              <li>The Meadow Apiary</li>
              <li>Est. 2024</li>
            </ul>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-[#F5EDDF]/15 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="text-[11px] tracking-[0.24em] uppercase text-[#F5EDDF]/50">
            © {year} Honique Farms — All rights reserved
          </div>
          <a
            href="#top"
            onClick={scrollTop}
            className="text-[11px] tracking-[0.24em] uppercase text-[#F5EDDF]/75 hover:text-[#C5A059] transition-colors duration-300"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
};
