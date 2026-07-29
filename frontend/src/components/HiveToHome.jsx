import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { HOME } from '@/constants/testIds';

const STEPS = [
  { n: '01', title: 'Flower', body: 'Wild meadows in bloom. Nature sets the palette.' },
  { n: '02', title: 'Bee', body: 'The forager. Quiet, tireless, essential.' },
  { n: '03', title: 'Hive', body: 'The workshop. Warm, humming, alive.' },
  { n: '04', title: 'Harvest', body: 'Only what the hive can spare. Never more.' },
  { n: '05', title: 'Packaging', body: 'By hand, sealed with care, labelled honest.' },
  { n: '06', title: 'Your Home', body: 'A jar arrives. The ritual begins.' },
];

export const HiveToHome = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  const yParallax = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <section
      id="journey"
      ref={ref}
      data-testid={HOME.hiveSection}
      className="relative py-24 md:py-36 bg-[#F5EDDF] overflow-hidden"
    >
      {/* Subtle parallax honeycomb hint */}
      <motion.div
        style={{ y: yParallax }}
        aria-hidden="true"
        className="absolute right-[-6%] top-[10%] w-[420px] h-[420px] opacity-[0.06] pointer-events-none"
      >
        <svg viewBox="0 0 200 200" fill="none">
          {Array.from({ length: 4 }).map((_, row) =>
            Array.from({ length: 4 }).map((_, col) => {
              const x = col * 46 + (row % 2 ? 23 : 0);
              const y = row * 40;
              return (
                <polygon
                  key={`${row}-${col}`}
                  points={`${x + 12},${y} ${x + 36},${y} ${x + 48},${y + 20} ${x + 36},${y + 40} ${x + 12},${y + 40} ${x},${y + 20}`}
                  stroke="#1A1A1A"
                  strokeWidth="1"
                  fill="none"
                />
              );
            })
          )}
        </svg>
      </motion.div>

      <div className="max-w-[100rem] mx-auto px-6 md:px-10 relative">
        <div className="flex items-center gap-3 mb-8">
          <span className="w-8 h-px bg-[#C5A059]" />
          <span className="overline">Hive to Home — Chapter 04</span>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1, ease: [0.65, 0, 0.35, 1] }}
          className="font-serif-editorial text-[40px] sm:text-[52px] md:text-[64px] leading-[1.02] tracking-tight text-[#1A1A1A] max-w-[900px]"
        >
          Six honest steps.<br />
          <span className="italic text-[#C5A059]">One journey.</span>
        </motion.h2>

        {/* Timeline */}
        <div className="mt-20 md:mt-28 relative">
          {/* Vertical line */}
          <div className="hidden md:block absolute left-[calc(50%-0.5px)] top-0 bottom-0 w-px bg-black/10" />
          <motion.div
            style={{ height: lineHeight }}
            className="hidden md:block absolute left-[calc(50%-0.5px)] top-0 w-px bg-[#C5A059] origin-top"
          />

          <div className="flex flex-col gap-16 md:gap-24">
            {STEPS.map((s, i) => {
              const isRight = i % 2 === 1;
              return (
                <motion.div
                  key={s.n}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-16 items-center"
                >
                  <div className={`${isRight ? 'md:order-2 md:pl-16' : 'md:pr-16 md:text-right'}`}>
                    <div className="font-serif-editorial text-[#C5A059] text-[14px] tracking-[0.24em]">
                      STEP {s.n}
                    </div>
                    <h3 className="mt-3 font-serif-editorial text-[36px] md:text-[48px] leading-tight tracking-tight text-[#1A1A1A]">
                      {s.title}
                    </h3>
                    <p className="mt-4 text-[14px] md:text-[15px] text-[#4A4A4A] leading-[1.8] max-w-sm md:inline-block">
                      {s.body}
                    </p>
                  </div>

                  <div
                    className={`hidden md:flex ${isRight ? 'md:order-1 justify-end' : 'justify-start'}`}
                  >
                    <div className="relative">
                      {/* Node dot */}
                      <span className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 left-[calc(100%+64px)] w-3 h-3 rounded-full bg-[#C5A059]" />
                      {/* Empty visual column for alignment; kept minimal for editorial calm */}
                      <div className="w-[240px] h-px" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
