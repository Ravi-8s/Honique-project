import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import products, { categories } from '../data/products';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';

const Shop = () => {
  const [params, setParams] = useSearchParams();
  const initialCat = params.get('cat') || 'All';
  const [cat, setCat] = useState(initialCat);
  const [sort, setSort] = useState('featured');
  const [priceMax, setPriceMax] = useState(80);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  useEffect(() => {
    const next = new URLSearchParams(params);
    if (cat === 'All') next.delete('cat'); else next.set('cat', cat);
    setParams(next, { replace: true });
    // eslint-disable-next-line
  }, [cat]);

  const filtered = useMemo(() => {
    let list = products.filter(p => (cat === 'All' || p.category === cat) && p.price <= priceMax);
    if (sort === 'price-asc') list = [...list].sort((a,b)=>a.price-b.price);
    if (sort === 'price-desc') list = [...list].sort((a,b)=>b.price-a.price);
    if (sort === 'name') list = [...list].sort((a,b)=>a.name.localeCompare(b.name));
    return list;
  }, [cat, sort, priceMax]);

  return (
    <main data-testid="shop-page" className="pt-32 pb-24 min-h-screen">
      <section className="max-w-[1440px] mx-auto px-6 md:px-10">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }} className="grid grid-cols-12 gap-6 items-end mb-16">
          <div className="col-span-12 md:col-span-8">
            <p className="text-[10px] uppercase tracking-[0.32em] text-ink-soft mb-6">The Shop · Harvest {new Date().getFullYear()}</p>
            <h1 className="font-serif-display text-7xl md:text-9xl leading-[0.92]">
              Every jar,<br /><span className="italic text-ink-soft">accounted for.</span>
            </h1>
          </div>
          <div className="col-span-12 md:col-span-4 md:text-right">
            <p className="text-ink-soft text-sm leading-relaxed max-w-xs md:ml-auto">A small, seasonal shelf. When something is gone, it is gone — the meadow decides.</p>
            <p className="mt-4 text-[11px] uppercase tracking-[0.24em] text-ink-soft" data-testid="shop-result-count">{filtered.length} of {products.length} jars</p>
          </div>
        </motion.div>

        <div className="grid grid-cols-12 gap-10">
          {/* Sidebar */}
          <aside className="col-span-12 md:col-span-3 md:sticky md:top-28 self-start" data-testid="shop-sidebar">
            <div className="border-t border-ink/15 pt-6">
              <p className="text-[10px] uppercase tracking-[0.28em] text-ink-soft mb-5">Category</p>
              <ul className="space-y-3">
                {categories.map((c) => (
                  <li key={c}>
                    <button
                      onClick={() => setCat(c)}
                      data-testid={`filter-cat-${c.toLowerCase()}`}
                      className={`text-left font-serif italic text-2xl transition-colors duration-300 ${cat === c ? 'text-ink' : 'text-ink/40 hover:text-ink'}`}
                    >
                      {c}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-ink/15 pt-6 mt-10">
              <p className="text-[10px] uppercase tracking-[0.28em] text-ink-soft mb-5">Price <span className="text-ink-soft/70">· up to ${priceMax}</span></p>
              <input
                type="range"
                min={20}
                max={80}
                step={2}
                value={priceMax}
                onChange={(e)=>setPriceMax(parseInt(e.target.value))}
                data-testid="filter-price-range"
                className="w-full accent-ink"
                aria-label="Max price"
              />
              <div className="flex justify-between text-[11px] uppercase tracking-[0.22em] text-ink-soft mt-2"><span>$20</span><span>$80</span></div>
            </div>

            <div className="border-t border-ink/15 pt-6 mt-10">
              <p className="text-[10px] uppercase tracking-[0.28em] text-ink-soft mb-5">Sort by</p>
              <Select value={sort} onValueChange={setSort}>
                <SelectTrigger data-testid="filter-sort-trigger" className="w-full rounded-full border-ink/15 bg-transparent">
                  <SelectValue placeholder="Featured" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">Featured</SelectItem>
                  <SelectItem value="price-asc">Price · low to high</SelectItem>
                  <SelectItem value="price-desc">Price · high to low</SelectItem>
                  <SelectItem value="name">Name · A to Z</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </aside>

          {/* Grid */}
          <div className="col-span-12 md:col-span-9" data-testid="shop-grid">
            {filtered.length === 0 ? (
              <div className="py-24 text-center border border-dashed border-ink/15 rounded-3xl">
                <p className="font-serif italic text-4xl">Nothing in this filter.</p>
                <p className="text-ink-soft mt-3">Try a different chapter, or raise the price.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
                {filtered.map((p, i) => <ProductCard product={p} key={p.id} index={i} />)}
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Shop;
