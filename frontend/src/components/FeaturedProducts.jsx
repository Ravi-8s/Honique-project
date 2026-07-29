import { motion } from 'framer-motion';
import { Plus, ArrowUpRight } from 'lucide-react';
import { HOME } from '@/constants/testIds';
import { useCart } from '@/context/CartContext';

const PRODUCTS = [
  {
    id: 'wildflower-raw',
    name: 'Wildflower Raw Honey',
    weight: '500g',
    price: 24.0,
    tagline: 'MILD · FLORAL · EVERYDAY',
    description:
      'Unfiltered raw honey drawn from open wildflower meadows. Light, smooth and quietly floral — a warm daily ritual.',
    image:
      'https://images.pexels.com/photos/18581552/pexels-photo-18581552.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1200&w=900',
  },
  {
    id: 'forest-reserve',
    name: 'Forest Honey',
    weight: '500g',
    price: 34.0,
    tagline: 'RICH · ROBUST · DISTINCT',
    description:
      'A deep amber honey gathered from wild forest blooms. Full-bodied, minerally, unmistakably its own.',
    image:
      'https://images.pexels.com/photos/35310735/pexels-photo-35310735.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1200&w=900',
  },
];

export const FeaturedProducts = () => {
  const { addItem } = useCart();

  return (
    <section
      id="shop"
      data-testid={HOME.productsSection}
      className="relative py-24 md:py-32 bg-[#F5EDDF]"
    >
      <div className="max-w-[100rem] mx-auto px-6 md:px-10">
        {/* Section header */}
        <div className="flex items-end justify-between mb-14 md:mb-20 flex-wrap gap-6">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-px bg-[#C5A059]" />
              <span className="overline">Our Honey — Chapter 02</span>
            </div>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1, ease: [0.65, 0, 0.35, 1] }}
              className="font-serif-editorial text-[#1A1A1A] leading-[1.02] text-[40px] sm:text-[52px] md:text-[64px] tracking-tight max-w-[720px]"
            >
              Two expressions.<br />
              <span className="italic text-[#C5A059]">One promise.</span>
            </motion.h2>
          </div>

          <a
            href="#story"
            className="nav-underline text-[12px] tracking-[0.22em] uppercase font-medium inline-flex items-center gap-2 text-[#1A1A1A]"
          >
            View All <ArrowUpRight className="w-4 h-4" strokeWidth={1.4} />
          </a>
        </div>

        {/* Two-product grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {PRODUCTS.map((p, i) => (
            <motion.article
              key={p.id}
              data-testid={HOME.productCard}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1], delay: i * 0.12 }}
              className="group relative bg-[#EFE6D5] overflow-hidden"
            >
              <div className="grid grid-cols-1 md:grid-cols-5">
                <div className="md:col-span-2 aspect-square md:aspect-auto img-zoom">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>

                <div className="md:col-span-3 p-7 md:p-9 flex flex-col justify-between min-h-[280px]">
                  <div>
                    <h3 className="font-serif-editorial text-[26px] md:text-[30px] leading-tight tracking-tight text-[#1A1A1A]">
                      {p.name}
                    </h3>
                    <div className="mt-3 text-[10px] tracking-[0.28em] text-[#C5A059] font-medium">
                      {p.tagline}
                    </div>
                    <p className="mt-5 text-[14px] text-[#4A4A4A] leading-[1.75] max-w-sm">
                      {p.description}
                    </p>
                  </div>

                  <div className="mt-8 flex items-center justify-between">
                    <div className="flex items-baseline gap-4">
                      <span className="text-[11px] tracking-[0.24em] text-[#4A4A4A]">{p.weight}</span>
                      <span className="font-serif-editorial text-[22px] text-[#1A1A1A]">${p.price.toFixed(2)}</span>
                    </div>
                    <button
                      data-testid={`${HOME.addToCart}-${p.id}`}
                      onClick={() => addItem(p)}
                      aria-label={`Add ${p.name} to cart`}
                      className="btn-lift w-12 h-12 rounded-full bg-[#1A1A1A] text-[#F5EDDF] flex items-center justify-center hover:bg-[#C5A059]"
                    >
                      <Plus className="w-5 h-5" strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
