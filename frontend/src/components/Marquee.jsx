import { motion } from 'framer-motion';
import { HOME } from '@/constants/testIds';

export const Marquee = () => {
  const line = 'Pure honey — Hive to Home — Est. 2024 — Honique Farms — ';
  const repeated = Array.from({ length: 8 }).map((_, i) => line);
  return (
    <section
      aria-label="Brand marquee"
      className="relative bg-[#F5EDDF] py-10 md:py-14 border-y border-black/[0.08] overflow-hidden"
    >
      <div className="marquee-track font-serif-editorial italic text-[64px] md:text-[100px] leading-none tracking-tight text-[#1A1A1A]/15">
        {[...repeated, ...repeated].map((t, i) => (
          <span key={i}>{t}</span>
        ))}
      </div>
    </section>
  );
};
