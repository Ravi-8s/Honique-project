import React from 'react';
import { motion } from 'framer-motion';

const chapters = [
  {
    n: '01',
    title: 'We wait for the flowers.',
    body: 'Every jar begins with a bloom we did not plant. We harvest only when the meadow decides — never before, never on a schedule.',
    image: 'https://images.unsplash.com/photo-1533158388470-9a56699990c6?crop=entropy&cs=srgb&fm=jpg&q=85',
    align: 'left',
  },
  {
    n: '02',
    title: 'The bees keep the recipe.',
    body: 'We do not heat, filter, or blend. What arrives in the jar is what left the hive, translated only by gravity and time.',
    image: 'https://images.unsplash.com/photo-1622906608804-6c6ce517a6f0?crop=entropy&cs=srgb&fm=jpg&q=85',
    align: 'right',
  },
  {
    n: '03',
    title: 'Nothing hurried, nothing hidden.',
    body: 'One farm. Three families. Fifty years of the same slow work. You can read the harvest date on the base of every jar.',
    image: 'https://images.unsplash.com/photo-1471943311424-646960669fbc?crop=entropy&cs=srgb&fm=jpg&q=85',
    align: 'left',
  },
];

const Manifesto = () => {
  return (
    <section id="manifesto" data-testid="manifesto-section" className="relative py-24 md:py-40 bg-cream">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-12 gap-6 mb-20 md:mb-32">
          <div className="col-span-12 md:col-span-4">
            <p className="text-[10px] uppercase tracking-[0.32em] text-ink-soft">Chapter Notes</p>
          </div>
          <div className="col-span-12 md:col-span-8">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="font-serif-display text-6xl md:text-8xl leading-[0.95]"
            >
              A manifesto,<br /><span className="italic text-ink-soft">in three quiet parts.</span>
            </motion.h2>
          </div>
        </div>

        <div className="space-y-24 md:space-y-40">
          {chapters.map((c, i) => (
            <motion.article
              key={c.n}
              data-testid={`manifesto-chapter-${c.n}`}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1.1, ease: [0.2, 0.8, 0.2, 1] }}
              className="relative grid grid-cols-12 gap-6 items-center"
            >
              <span
                aria-hidden
                className={`hidden md:block absolute font-serif text-[22vw] leading-none text-ink/[0.05] -z-0 select-none ${c.align === 'left' ? 'left-0 top-0' : 'right-0 top-0'}`}
              >{c.n}</span>

              {c.align === 'left' ? (
                <>
                  <div className="col-span-12 md:col-span-6 relative z-10">
                    <span className="font-serif italic text-2xl text-amber">N° {c.n}</span>
                    <h3 className="font-serif-display text-5xl md:text-7xl mt-4 leading-[0.98]">{c.title}</h3>
                    <p className="mt-8 text-ink-soft text-lg leading-relaxed max-w-[420px]">{c.body}</p>
                  </div>
                  <div className="col-span-12 md:col-span-6 relative z-10">
                    <motion.div
                      initial={{ scale: 1.08 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.6 }}
                      className="aspect-[4/5] overflow-hidden rounded-[32px] shadow-soft"
                    >
                      <img src={c.image} alt={c.title} className="w-full h-full object-cover" loading="lazy"/>
                    </motion.div>
                  </div>
                </>
              ) : (
                <>
                  <div className="col-span-12 md:col-span-6 order-2 md:order-1 relative z-10">
                    <motion.div
                      initial={{ scale: 1.08 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.6 }}
                      className="aspect-[5/4] overflow-hidden rounded-[32px] shadow-soft"
                    >
                      <img src={c.image} alt={c.title} className="w-full h-full object-cover" loading="lazy"/>
                    </motion.div>
                  </div>
                  <div className="col-span-12 md:col-span-6 order-1 md:order-2 relative z-10 md:pl-10">
                    <span className="font-serif italic text-2xl text-amber">N° {c.n}</span>
                    <h3 className="font-serif-display text-5xl md:text-7xl mt-4 leading-[0.98]">{c.title}</h3>
                    <p className="mt-8 text-ink-soft text-lg leading-relaxed max-w-[420px]">{c.body}</p>
                  </div>
                </>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Manifesto;
