import { motion } from 'framer-motion';
import { HOME } from '@/constants/testIds';

const PROMISES = [
  { label: 'Raw & unfiltered', body: 'Never overheated, never processed away.' },
  { label: 'Single origin', body: 'Traceable from meadow, forest and hive.' },
  { label: 'No additives', body: 'No syrups, no colours, no shortcuts.' },
  { label: 'Ethical hives', body: 'The bees keep what they need. Always.' },
];

export const PurityPromise = () => {
  return (
    <section
      id="purity"
      data-testid={HOME.puritySection}
      className="relative py-24 md:py-32 bg-[#1A1A1A] text-[#F5EDDF]"
    >
      <div className="max-w-[100rem] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-14">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3 mb-8">
            <span className="w-8 h-px bg-[#C5A059]" />
            <span className="overline" style={{ color: '#C5A059' }}>The Promise — Chapter 05</span>
          </div>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1, ease: [0.65, 0, 0.35, 1] }}
            className="font-serif-editorial text-[40px] sm:text-[52px] md:text-[60px] leading-[1.02] tracking-tight"
          >
            Nothing added.<br />
            <span className="italic text-[#C5A059]">Nothing hidden.</span>
          </motion.h2>
          <p className="mt-8 max-w-md text-[15px] text-[#F5EDDF]/70 leading-[1.85]">
            A quiet commitment we make with every jar. If it isn&apos;t honest, it doesn&apos;t leave the hive.
          </p>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-10 md:gap-14">
          {PROMISES.map((p, i) => (
            <motion.div
              key={p.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1], delay: i * 0.1 }}
              className="border-t border-[#F5EDDF]/15 pt-6"
            >
              <div className="font-serif-editorial text-[24px] md:text-[26px] text-[#F5EDDF] tracking-tight">
                {p.label}
              </div>
              <p className="mt-3 text-[14px] text-[#F5EDDF]/60 leading-[1.8]">
                {p.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
