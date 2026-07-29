import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const headline = [
  { text: 'Slow', italic: false },
  { text: 'honey', italic: true },
  { text: 'for', italic: false },
  { text: 'quiet', italic: true },
  { text: 'mornings.', italic: false },
];

const container = { hidden: {}, visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } } };
const line = { hidden: { y: '110%' }, visible: { y: '0%', transition: { duration: 1.1, ease: [0.2, 0.8, 0.2, 1] } } };

const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yImg = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const yBlob = useTransform(scrollYProgress, [0, 1], ['0%', '-25%']);
  const scaleImg = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section ref={ref} data-testid="hero-section" className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden">
      {/* Ambient organic blob */}
      <motion.div
        style={{ y: yBlob }}
        aria-hidden
        className="absolute -top-24 -right-24 w-[560px] h-[560px] rounded-full blur-3xl opacity-70 animate-drift-slow"
      >
        <div className="w-full h-full rounded-full" style={{ background: 'radial-gradient(circle at 30% 30%, #F5E6E8 0%, #E3E7D3 45%, transparent 75%)' }} />
      </motion.div>
      <motion.div
        aria-hidden
        className="absolute top-1/2 -left-40 w-[420px] h-[420px] rounded-full blur-3xl opacity-60"
        style={{ background: 'radial-gradient(circle, #E5C15A 0%, transparent 65%)' }}
      />

      <div className="relative max-w-[1440px] mx-auto px-6 md:px-10 grid grid-cols-12 gap-6 items-end">
        {/* Left: numbered mark */}
        <div className="col-span-12 md:col-span-1 hidden md:flex flex-col gap-2 pb-6">
          <span className="text-[10px] uppercase tracking-[0.28em] text-ink-soft">N°</span>
          <span className="font-serif text-4xl italic">01</span>
          <div className="w-px h-24 bg-ink/15 mt-4" />
        </div>

        {/* Center: massive kinetic headline */}
        <div className="col-span-12 md:col-span-8">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="text-[11px] md:text-[12px] uppercase tracking-[0.32em] text-ink-soft mb-8"
          >
            <span className="inline-block w-8 h-px bg-ink-soft align-middle mr-3" />
            Honique Farms · Small-batch harvest N° {new Date().getFullYear()}
          </motion.p>

          <motion.h1
            variants={container}
            initial="hidden"
            animate="visible"
            className="font-serif-display text-[15vw] md:text-[10.5vw] lg:text-[9.2vw] leading-[0.92] tracking-tight"
            data-testid="hero-headline"
          >
            {headline.map((w, i) => (
              <span key={i} className="reveal-line">
                <motion.span variants={line} className={`${w.italic ? 'italic text-ink-soft' : ''} pr-4`}>{w.text}</motion.span>
              </span>
            ))}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.9 }}
            className="mt-10 flex flex-col sm:flex-row gap-4 sm:items-center"
          >
            <Link
              to="/shop"
              data-testid="hero-shop-cta"
              className="group inline-flex items-center gap-3 px-7 h-14 rounded-full bg-ink text-cream text-[11px] uppercase tracking-[0.28em] hover:bg-amber transition-colors duration-500"
            >
              <span>Shop the harvest</span>
              <ArrowUpRight size={16} strokeWidth={1.5} className="transition-transform duration-500 group-hover:rotate-45"/>
            </Link>
            <Link
              to="/farm"
              data-testid="hero-story-cta"
              className="group inline-flex items-center gap-3 h-14 pr-3 text-[11px] uppercase tracking-[0.28em] text-ink-soft hover:text-ink transition-colors"
            >
              <span className="w-6 h-px bg-current transition-all duration-500 group-hover:w-12"/>
              <span>Our story</span>
            </Link>
          </motion.div>
        </div>

        {/* Right: hero product photograph with parallax */}
        <div className="col-span-12 md:col-span-3 mt-14 md:mt-0">
          <motion.div
            initial={{ opacity: 0, y: 60, rotate: -3 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ delay: 0.6, duration: 1.3, ease: [0.2, 0.8, 0.2, 1] }}
            style={{ y: yImg, scale: scaleImg }}
            className="relative aspect-[3/4] rounded-[999px] overflow-hidden shadow-lift"
            data-testid="hero-product-image"
          >
            <img
              src="https://images.unsplash.com/photo-1625600243103-1dc6824c6c8a?crop=entropy&cs=srgb&fm=jpg&q=85"
              alt="Honique honey jar"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 spot-glow mix-blend-multiply" />
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6, duration: 0.8 }}
            className="mt-6 font-serif italic text-lg leading-snug text-ink-soft max-w-[220px]"
          >
            Wildflower Reserve — drawn on a Tuesday, in the light rain.
          </motion.p>
        </div>
      </div>

      {/* Underline stroke — hand-drawn */}
      <svg aria-hidden className="absolute bottom-12 left-1/2 -translate-x-1/2 w-[80%] max-w-[900px] h-8 opacity-25" viewBox="0 0 900 40" fill="none">
        <path d="M 5 25 C 220 5, 460 45, 895 15" stroke="#C59B27" strokeWidth="1.5" strokeLinecap="round" className="stroke-hand"/>
      </svg>
    </section>
  );
};

export default Hero;
