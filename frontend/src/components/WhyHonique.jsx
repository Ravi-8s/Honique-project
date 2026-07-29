import { motion } from 'framer-motion';
import { HOME } from '@/constants/testIds';

const PILLARS = [
  {
    n: '01',
    title: 'Pure by design',
    body: 'Nothing added, nothing removed. Just honey — the way the hive intended.',
  },
  {
    n: '02',
    title: 'Kept by hand',
    body: 'Small batches tended with quiet care. No shortcuts, no industrial rush.',
  },
  {
    n: '03',
    title: 'Kind to bees',
    body: 'Bee-first apiaries. We take only what the hive can give in abundance.',
  },
];

export const WhyHonique = () => {
  return (
    <section
      id="why"
      data-testid={HOME.whySection}
      className="relative py-24 md:py-32 bg-[#EFE6D5]"
    >
      <div className="max-w-[100rem] mx-auto px-6 md:px-10">
        <div className="flex items-center gap-3 mb-8">
          <span className="w-8 h-px bg-[#C5A059]" />
          <span className="overline">Why Honique — Chapter 03</span>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1, ease: [0.65, 0, 0.35, 1] }}
          className="font-serif-editorial text-[40px] sm:text-[52px] md:text-[64px] leading-[1.02] tracking-tight text-[#1A1A1A] max-w-[820px]"
        >
          A quieter kind of <span className="italic text-[#C5A059]">luxury.</span>
        </motion.h2>

        <div className="mt-16 md:mt-20 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-14">
          {PILLARS.map((p, i) => (
            <motion.div
              key={p.n}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1], delay: i * 0.12 }}
              className="border-t border-black/[0.12] pt-8"
            >
              <div className="font-serif-editorial text-[#C5A059] text-[36px] leading-none tracking-tight">
                {p.n}
              </div>
              <h3 className="mt-6 font-serif-editorial text-[24px] md:text-[28px] text-[#1A1A1A] tracking-tight">
                {p.title}
              </h3>
              <p className="mt-4 text-[14px] md:text-[15px] text-[#4A4A4A] leading-[1.8] max-w-sm">
                {p.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
