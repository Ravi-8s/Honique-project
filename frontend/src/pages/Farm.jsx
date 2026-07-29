import React, { useEffect } from 'react';
import Process from '../components/Process';
import EditorialMarquee from '../components/EditorialMarquee';
import { motion } from 'framer-motion';

const gallery = [
  'https://images.unsplash.com/photo-1533158388470-9a56699990c6?crop=entropy&cs=srgb&fm=jpg&q=85',
  'https://images.unsplash.com/photo-1471943311424-646960669fbc?crop=entropy&cs=srgb&fm=jpg&q=85',
  'https://images.unsplash.com/photo-1587049633312-d628ae50a8ae?crop=entropy&cs=srgb&fm=jpg&q=85',
  'https://images.unsplash.com/photo-1622906608804-6c6ce517a6f0?crop=entropy&cs=srgb&fm=jpg&q=85',
];

const Farm = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <main data-testid="farm-page" className="pt-32">
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 pb-16 md:pb-24">
        <p className="text-[10px] uppercase tracking-[0.32em] text-ink-soft mb-8">Our Farm · Vale of Bramley</p>
        <div className="grid grid-cols-12 gap-6">
          <h1 className="col-span-12 md:col-span-9 font-serif-display text-6xl md:text-9xl leading-[0.95]">
            Seventy-eight hives.<br/> <span className="italic text-ink-soft">One meadow.</span> Three families who won't hurry.
          </h1>
          <div className="col-span-12 md:col-span-3 md:col-start-10 md:pt-6">
            <p className="text-ink-soft leading-relaxed">The apiary sits between an old orchard and a river we don't cross. Everything you taste comes from within a mile of that line.</p>
          </div>
        </div>
      </section>

      {/* Photo grid */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 pb-20">
        <div className="grid grid-cols-12 gap-4 md:gap-6" data-testid="farm-gallery">
          {gallery.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.9, delay: i * 0.08, ease: [0.2, 0.8, 0.2, 1] }}
              className={`${i === 0 ? 'col-span-12 md:col-span-8 aspect-[16/10]' : i === 1 ? 'col-span-12 md:col-span-4 aspect-[3/4]' : i === 2 ? 'col-span-6 md:col-span-5 aspect-[4/5]' : 'col-span-6 md:col-span-7 aspect-[16/10]'} overflow-hidden rounded-[28px] shadow-soft`}
            >
              <img src={src} alt={`Farm view ${i+1}`} className="w-full h-full object-cover" loading="lazy"/>
            </motion.div>
          ))}
        </div>
      </section>

      <Process />
      <EditorialMarquee />
    </main>
  );
};

export default Farm;
