import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const BrandStory = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '10%']);

  return (
    <section ref={ref} data-testid="brand-story-section" className="relative py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 grid grid-cols-12 gap-6 items-center">
        <div className="col-span-12 md:col-span-5 relative">
          <motion.div style={{ y }} className="relative aspect-[3/4] rounded-[36px] overflow-hidden shadow-soft">
            <img
              src="https://images.unsplash.com/photo-1622906608804-6c6ce517a6f0?crop=entropy&cs=srgb&fm=jpg&q=85"
              alt="Beekeeper tending hive"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </motion.div>
          <div className="absolute -bottom-6 -right-6 md:right-8 w-40 h-40 rounded-full bg-blush/70 blur-2xl -z-10"/>
        </div>

        <div className="col-span-12 md:col-span-6 md:col-start-7">
          <p className="text-[10px] uppercase tracking-[0.32em] text-ink-soft mb-6">The people · N° 03</p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="font-serif-display text-5xl md:text-7xl leading-[0.98]"
          >
            A family, <span className="italic text-ink-soft">a meadow, </span>and half a century of listening.
          </motion.h2>
          <div className="mt-10 space-y-6 text-lg text-ink-soft leading-relaxed max-w-[520px]">
            <p>Honique began in 1974 with two hives at the back of my grandfather's orchard. Fifty years later there are seventy-eight, and we still keep them the way he did — quietly, seasonally, and without shortcuts.</p>
            <p>Every jar is raw, unblended, and dated by the week it was drawn. The label tells you what the bees were on when they made it. If we don't have it, we say so.</p>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
            {[
              { k: '78', v: 'Hives' },
              { k: '3', v: 'Families' },
              { k: '50y', v: 'Slow years' },
            ].map((s) => (
              <div key={s.v} className="border-t border-ink/15 pt-3">
                <p className="font-serif text-4xl">{s.k}</p>
                <p className="text-[10px] uppercase tracking-[0.24em] text-ink-soft mt-1">{s.v}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandStory;
