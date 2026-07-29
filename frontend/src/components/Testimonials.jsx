import { motion } from 'framer-motion';
import { HOME } from '@/constants/testIds';

const QUOTES = [
  {
    q: 'A jar that tastes exactly like the meadow it came from. Rare.',
    by: 'Elena K.',
    role: 'Pastry chef',
  },
  {
    q: 'The kind of honest sweetness that feels remembered, not manufactured.',
    by: 'Marcus H.',
    role: 'Home cook',
  },
  {
    q: 'The packaging is calm, the honey quieter still. Simply beautiful.',
    by: 'Aisha R.',
    role: 'Long-time customer',
  },
];

export const Testimonials = () => {
  return (
    <section
      id="voices"
      data-testid={HOME.testimonialsSection}
      className="relative py-24 md:py-32 bg-[#EFE6D5]"
    >
      <div className="max-w-[100rem] mx-auto px-6 md:px-10">
        <div className="flex items-center gap-3 mb-8">
          <span className="w-8 h-px bg-[#C5A059]" />
          <span className="overline">Voices — Chapter 07</span>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1, ease: [0.65, 0, 0.35, 1] }}
          className="font-serif-editorial text-[40px] sm:text-[52px] md:text-[60px] leading-[1.02] tracking-tight text-[#1A1A1A] max-w-[900px]"
        >
          Kept, poured, <span className="italic text-[#C5A059]">remembered.</span>
        </motion.h2>

        <div className="mt-16 md:mt-20 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-14">
          {QUOTES.map((t, i) => (
            <motion.figure
              key={t.by}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1], delay: i * 0.12 }}
              className="border-t border-black/[0.12] pt-8"
            >
              <span className="font-serif-editorial italic text-[#C5A059] text-[64px] leading-none block -mt-2">
                &ldquo;
              </span>
              <blockquote className="mt-2 font-serif-editorial text-[22px] md:text-[24px] text-[#1A1A1A] leading-[1.35] tracking-tight">
                {t.q}
              </blockquote>
              <figcaption className="mt-6 text-[11px] tracking-[0.24em] uppercase text-[#4A4A4A]">
                — {t.by} · {t.role}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
};
