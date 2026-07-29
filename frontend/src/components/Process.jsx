import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const steps = [
  { n: 'I', title: 'Wait', body: 'Nothing is drawn until the meadow is generous. We visit, we do not force.' },
  { n: 'II', title: 'Draw', body: 'By hand, by frame, once per season. No heat, no filter, no spin at high speed.' },
  { n: 'III', title: 'Rest', body: 'Each harvest settles in glass for two weeks. The wax and pollen rise on their own time.' },
  { n: 'IV', title: 'Label', body: 'Dated by the week, signed by the person who drew it. Then it comes to you.' },
];

const Process = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const yImg = useTransform(scrollYProgress, [0, 1], ['-6%', '10%']);
  return (
    <section ref={ref} id="process" data-testid="process-section" className="relative py-24 md:py-32 bg-sage/50 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 grid grid-cols-12 gap-6">
        <div className="col-span-12 md:col-span-5 relative">
          <motion.div style={{ y: yImg }} className="sticky top-24 aspect-[3/4] rounded-[36px] overflow-hidden shadow-soft">
            <img src="https://images.unsplash.com/photo-1587049633312-d628ae50a8ae?crop=entropy&cs=srgb&fm=jpg&q=85" alt="Honey drawing" className="w-full h-full object-cover" loading="lazy"/>
            <div className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent"/>
            <p className="absolute bottom-6 left-6 font-serif italic text-cream text-xl">The last frame, June 14th.</p>
          </motion.div>
        </div>
        <div className="col-span-12 md:col-span-6 md:col-start-7">
          <p className="text-[10px] uppercase tracking-[0.32em] text-ink-soft mb-8">The process · N° 04</p>
          <h2 className="font-serif-display text-5xl md:text-7xl leading-[0.98] mb-16">
            Four steps,<br /><span className="italic text-ink-soft">unchanged since '74.</span>
          </h2>
          <ol className="space-y-10">
            {steps.map((s, i) => (
              <motion.li
                key={s.n}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.9, delay: i * 0.1, ease: [0.2, 0.8, 0.2, 1] }}
                className="grid grid-cols-12 gap-4 border-t border-ink/15 pt-6"
                data-testid={`process-step-${s.n}`}
              >
                <div className="col-span-2 font-serif text-3xl italic text-amber">{s.n}</div>
                <div className="col-span-10">
                  <h4 className="font-serif text-3xl mb-2">{s.title}</h4>
                  <p className="text-ink-soft text-base leading-relaxed">{s.body}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Process;
