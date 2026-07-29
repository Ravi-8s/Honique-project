import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ProductCard from './ProductCard';
import products from '../data/products';
import { ArrowUpRight } from 'lucide-react';

const Featured = () => {
  const featured = products.slice(0, 4);
  return (
    <section id="featured" data-testid="featured-section" className="relative py-24 md:py-32 bg-parchment/60">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-12 gap-6 items-end mb-16 md:mb-24">
          <div className="col-span-12 md:col-span-6">
            <p className="text-[10px] uppercase tracking-[0.32em] text-ink-soft mb-6">The Shelf · N° 02</p>
            <h2 className="font-serif-display text-6xl md:text-8xl leading-[0.95]">
              Four jars,<br /><span className="italic text-ink-soft">four seasons.</span>
            </h2>
          </div>
          <div className="col-span-12 md:col-span-4 md:col-start-9 flex md:justify-end">
            <Link
              to="/shop"
              data-testid="featured-view-all"
              className="group inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-ink-soft hover:text-ink transition-colors"
            >
              <span>View the full shop</span>
              <ArrowUpRight size={16} strokeWidth={1.5} className="transition-transform duration-500 group-hover:rotate-45"/>
            </Link>
          </div>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10"
        >
          {featured.map((p, i) => (
            <ProductCard product={p} key={p.id} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Featured;
