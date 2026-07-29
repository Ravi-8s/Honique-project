import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { Plus } from 'lucide-react';

const ProductCard = ({ product, index = 0, variant = 'default' }) => {
  const { addItem } = useCart();

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, delay: index * 0.08, ease: [0.2, 0.8, 0.2, 1] }}
      className="group relative"
      data-testid={`product-card-${product.id}`}
    >
      <Link to={`/shop/${product.id}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-parchment">
          <div className="absolute inset-0 spot-glow opacity-70 pointer-events-none" />
          <motion.img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover"
            initial={{ scale: 1.08 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            whileHover={{ scale: 1.05 }}
          />
          {product.tags?.[0] && (
            <span className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-cream/85 backdrop-blur text-[10px] uppercase tracking-[0.24em]">{product.tags[0]}</span>
          )}
          <span className="absolute top-4 right-4 z-10 font-serif italic text-lg text-ink/60">{product.subtitle.split('·').pop().trim()}</span>

          <button
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); addItem(product, 1); }}
            data-testid={`product-quickadd-${product.id}`}
            aria-label={`Add ${product.name} to cart`}
            className="absolute bottom-4 right-4 z-10 h-11 w-11 rounded-full bg-ink text-cream flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 hover:bg-amber"
          >
            <Plus size={16} strokeWidth={1.5}/>
          </button>
        </div>

        <div className="mt-5 flex items-baseline justify-between gap-4">
          <div>
            <h3 className="font-serif text-2xl leading-tight">{product.name}</h3>
            <p className="text-[11px] uppercase tracking-[0.22em] text-ink-soft mt-1">{product.category} · {product.weight}</p>
          </div>
          <p className="font-serif text-2xl tabular-nums whitespace-nowrap">${product.price}</p>
        </div>
      </Link>
    </motion.article>
  );
};

export default ProductCard;
