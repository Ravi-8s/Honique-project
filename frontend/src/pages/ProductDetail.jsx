import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Minus, Plus, ArrowLeft } from 'lucide-react';
import { getProductById, getRelated } from '../data/products';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = getProductById(id);
  const [qty, setQty] = useState(1);
  const [activeIdx, setActiveIdx] = useState(0);
  const { addItem } = useCart();

  useEffect(() => { window.scrollTo(0, 0); setQty(1); setActiveIdx(0); }, [id]);

  if (!product) {
    return (
      <main className="pt-40 pb-24 text-center" data-testid="product-not-found">
        <p className="font-serif italic text-4xl">This jar is no longer with us.</p>
        <Link to="/shop" className="inline-block mt-8 px-6 py-3 rounded-full bg-ink text-cream text-[11px] uppercase tracking-[0.24em]">Back to shop</Link>
      </main>
    );
  }
  const related = getRelated(product.id, product.category);
  const gallery = product.gallery?.length ? product.gallery : [product.image];

  return (
    <main data-testid="product-detail-page" className="pt-28 pb-24">
      <section className="max-w-[1440px] mx-auto px-6 md:px-10">
        <button onClick={() => navigate(-1)} data-testid="pd-back-btn" className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-ink-soft hover:text-ink transition-colors mb-10">
          <ArrowLeft size={14} strokeWidth={1.5}/> Back
        </button>

        <div className="grid grid-cols-12 gap-8 md:gap-14">
          {/* Gallery */}
          <div className="col-span-12 lg:col-span-7">
            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
              className="relative aspect-[4/5] rounded-[36px] overflow-hidden bg-parchment shadow-soft"
              data-testid="pd-main-image"
            >
              <div className="absolute inset-0 spot-glow opacity-70 pointer-events-none"/>
              <img src={gallery[activeIdx]} alt={product.name} className="absolute inset-0 w-full h-full object-cover"/>
              <span className="absolute top-6 left-6 px-3 py-1 rounded-full bg-cream/85 backdrop-blur text-[10px] uppercase tracking-[0.24em]">{product.subtitle}</span>
            </motion.div>

            {gallery.length > 1 && (
              <div className="flex gap-3 mt-4">
                {gallery.map((g, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIdx(i)}
                    data-testid={`pd-thumb-${i}`}
                    className={`h-20 w-20 rounded-2xl overflow-hidden border transition-all duration-300 ${activeIdx === i ? 'border-ink shadow-soft' : 'border-transparent opacity-60 hover:opacity-100'}`}
                  >
                    <img src={g} alt="" className="w-full h-full object-cover"/>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info sticky */}
          <div className="col-span-12 lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="text-[10px] uppercase tracking-[0.32em] text-ink-soft mb-4">{product.category} · {product.origin}</p>
              <h1 className="font-serif-display text-6xl md:text-7xl leading-[0.98]" data-testid="pd-title">
                {product.name}
              </h1>
              <p className="mt-6 text-4xl font-serif tabular-nums" data-testid="pd-price">${product.price} <span className="text-base text-ink-soft ml-2">/ {product.weight}</span></p>

              <p className="mt-8 text-lg leading-relaxed text-ink-soft max-w-[480px]">{product.description}</p>

              <div className="mt-10">
                <p className="text-[10px] uppercase tracking-[0.28em] text-ink-soft mb-3">Tasting notes</p>
                <ul className="flex flex-wrap gap-2">
                  {product.notes.map((n) => (
                    <li key={n} className="px-4 py-1.5 rounded-full border border-ink/15 text-sm text-ink-soft">{n}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-12 flex items-center gap-4">
                <div className="flex items-center border border-ink/15 rounded-full h-14">
                  <button data-testid="pd-qty-dec" onClick={()=>setQty(q=>Math.max(1,q-1))} className="w-12 h-full flex items-center justify-center hover:text-amber transition-colors" aria-label="Decrease quantity"><Minus size={15} strokeWidth={1.5}/></button>
                  <span className="w-8 text-center font-serif text-xl tabular-nums" data-testid="pd-qty">{qty}</span>
                  <button data-testid="pd-qty-inc" onClick={()=>setQty(q=>q+1)} className="w-12 h-full flex items-center justify-center hover:text-amber transition-colors" aria-label="Increase quantity"><Plus size={15} strokeWidth={1.5}/></button>
                </div>
                <button
                  onClick={() => addItem(product, qty)}
                  data-testid="pd-add-to-cart"
                  className="flex-1 h-14 rounded-full bg-ink text-cream text-[11px] uppercase tracking-[0.28em] hover:bg-amber transition-colors duration-500"
                >Add to basket · ${(product.price * qty).toFixed(0)}</button>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-6 text-sm">
                <div className="border-t border-ink/15 pt-4">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-ink-soft mb-1">Shipping</p>
                  <p>Ships within 3 days. Complimentary over $60.</p>
                </div>
                <div className="border-t border-ink/15 pt-4">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-ink-soft mb-1">Keep it</p>
                  <p>Pantry cool. Never refrigerate — honey remembers.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-32" data-testid="pd-related">
            <div className="flex items-end justify-between mb-12">
              <h3 className="font-serif-display text-4xl md:text-6xl leading-[0.98]">You may also love</h3>
              <Link to="/shop" className="hidden md:inline-flex text-[11px] uppercase tracking-[0.28em] text-ink-soft hover:text-ink transition-colors">View all</Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
              {related.map((p, i) => <ProductCard product={p} key={p.id} index={i}/>)}
            </div>
          </section>
        )}
      </section>
    </main>
  );
};

export default ProductDetail;
