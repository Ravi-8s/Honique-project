import React from 'react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    quote: 'Tastes like the field it came from. I keep the empty jar for wildflowers.',
    who: 'Marlene V.',
    role: 'Chef · Copenhagen',
  },
  {
    quote: 'I used to think honey was honey. This one changed my mornings.',
    who: 'Priya S.',
    role: 'Painter · Lisbon',
  },
  {
    quote: 'The dark buckwheat with a black coffee is a small ritual now.',
    who: 'Tomás L.',
    role: 'Baker · Mexico City',
  },
  {
    quote: 'Sent the trio to my mother. She wrote back with actual sentences.',
    who: 'Ines A.',
    role: 'Writer · Brooklyn',
  },
];

const Testimonials = () => {
  return (
    <section id="voices" data-testid="testimonials-section" className="relative py-24 md:py-32 bg-blush/50">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-12 gap-6 mb-16 md:mb-24">
          <div className="col-span-12 md:col-span-8 md:col-start-3 text-center">
            <p className="text-[10px] uppercase tracking-[0.32em] text-ink-soft mb-6">Kind words · N° 05</p>
            <h2 className="font-serif-display text-5xl md:text-7xl leading-[0.98]">
              What people <span className="italic">write to us,</span> unprompted.
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.who}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.9, delay: i * 0.08, ease: [0.2, 0.8, 0.2, 1] }}
              className={`relative bg-cream/70 backdrop-blur rounded-[32px] p-8 md:p-12 shadow-soft border border-black/5 ${i % 2 === 1 ? 'md:mt-16' : ''}`}
              data-testid={`testimonial-${i}`}
            >
              <span aria-hidden className="absolute -top-6 left-8 font-serif italic text-[110px] leading-none text-amber/60 select-none">"</span>
              <blockquote className="font-serif text-2xl md:text-3xl leading-snug relative z-10">{t.quote}</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-ink-soft">
                <span>{t.who}</span>
                <span className="w-1 h-1 rounded-full bg-amber"/>
                <span>{t.role}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
