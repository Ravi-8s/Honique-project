import { motion } from 'framer-motion';
import { ArrowRight, Leaf, ShieldCheck, Sprout, MapPin } from 'lucide-react';
import { HOME } from '@/constants/testIds';
import { FlyingBee } from './BeeSignature';

const HERO_IMG = 'https://images.unsplash.com/photo-1694457331480-b709d8496b1a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxNzV8MHwxfHNlYXJjaHwxfHxwcmVtaXVtJTIwbWluaW1hbGlzdCUyMGhvbmV5JTIwamFyJTIwcGhvdG9ncmFwaHl8ZW58MHx8fHwxNzg0NjAxNzk4fDA&ixlib=rb-4.1.0&q=85';

const LINE_VARIANT = {
  hidden: { y: '110%' },
  show: (i = 0) => ({
    y: '0%',
    transition: { duration: 1.1, ease: [0.77, 0, 0.175, 1], delay: 0.25 + i * 0.12 },
  }),
};

const FADE_UP = {
  hidden: { y: 20, opacity: 0 },
  show: (i = 0) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 0.9, ease: [0.65, 0, 0.35, 1], delay: 0.9 + i * 0.1 },
  }),
};

const TRUST_BADGES = [
  { icon: Leaf, title: '100% Natural', sub: 'Nothing added' },
  { icon: Sprout, title: 'Bee-friendly', sub: 'Ethical apiary' },
  { icon: ShieldCheck, title: 'Lab tested', sub: 'Purity guaranteed' },
  { icon: MapPin, title: 'Hive to Home', sub: 'Thoughtfully delivered' },
];

export const Hero = () => {
  return (
    <section id="top" className="relative pt-32 md:pt-36 pb-16 md:pb-20 overflow-hidden">
      <div className="max-w-[100rem] mx-auto px-6 md:px-10">
        {/* Overline chapter */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="flex items-center gap-3 mb-8 md:mb-10"
        >
          <span className="w-8 h-px bg-[#C5A059]" />
          <span className="overline">Chapter 01 — Origin</span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-start">
          {/* Left: Headline + copy */}
          <div className="lg:col-span-6 relative">
            <FlyingBee className="right-6 top-14 hidden md:block" />

            <h1
              data-testid={HOME.heroHeadline}
              className="font-serif-editorial text-[#1A1A1A] leading-[0.98] tracking-tight text-[52px] sm:text-[68px] md:text-[86px] lg:text-[92px]"
            >
              <span className="line-mask">
                <motion.span className="block" variants={LINE_VARIANT} initial="hidden" animate="show" custom={0}>
                  Pure honey.
                </motion.span>
              </span>
              <span className="line-mask">
                <motion.span
                  className="block italic text-[#C5A059] font-serif-editorial"
                  variants={LINE_VARIANT}
                  initial="hidden"
                  animate="show"
                  custom={1}
                >
                  From our hives
                </motion.span>
              </span>
              <span className="line-mask">
                <motion.span
                  className="block italic text-[#C5A059] font-serif-editorial"
                  variants={LINE_VARIANT}
                  initial="hidden"
                  animate="show"
                  custom={2}
                >
                  to your home.
                </motion.span>
              </span>
            </h1>

            <motion.p
              data-testid={HOME.heroDescription}
              variants={FADE_UP}
              initial="hidden"
              animate="show"
              custom={0}
              className="mt-8 md:mt-10 max-w-md text-[15px] md:text-base text-[#4A4A4A] leading-[1.75]"
            >
              Raw. Unfiltered. Ethically harvested. Because the honest things
              in life — like honey — should stay honest.
            </motion.p>

            <motion.div
              variants={FADE_UP}
              initial="hidden"
              animate="show"
              custom={1}
              className="mt-9 md:mt-10 flex items-center gap-6 flex-wrap"
            >
              <a
                data-testid={HOME.heroCtaPrimary}
                href="#shop"
                className="btn-lift group inline-flex items-center gap-4 rounded-full bg-[#1A1A1A] text-[#F5EDDF] pl-7 pr-2 py-2 text-[12px] tracking-[0.22em] uppercase font-medium"
              >
                Shop Honey
                <span className="w-10 h-10 rounded-full bg-[#F5EDDF] text-[#1A1A1A] flex items-center justify-center transition-transform duration-500 group-hover:rotate-[-45deg]">
                  <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
                </span>
              </a>
              <a
                data-testid={HOME.heroCtaSecondary}
                href="#story"
                className="nav-underline text-[12px] tracking-[0.24em] uppercase text-[#1A1A1A] font-medium"
              >
                Our Story
              </a>
            </motion.div>
          </div>

          {/* Right: Product photo with clipped frame + trust badges */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, ease: [0.65, 0, 0.35, 1], delay: 0.2 }}
              className="relative aspect-[4/5] md:aspect-[5/6] w-full max-w-[560px] ml-auto img-zoom"
              style={{
                clipPath: 'polygon(8% 0, 100% 0, 100% 100%, 0 100%, 0 12%)',
              }}
            >
              <img
                src={HERO_IMG}
                alt="Honique Farms honey jar"
                className="w-full h-full object-cover"
                loading="eager"
              />
              {/* Warm spotlight */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(60% 40% at 50% 45%, rgba(255,214,140,0.18), rgba(0,0,0,0) 70%)',
                }}
              />
            </motion.div>

            {/* Trust badge card — one editorial element, no clutter */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 1.1, ease: [0.65, 0, 0.35, 1] }}
              className="hidden md:flex absolute right-0 -bottom-6 lg:right-4 lg:top-1/2 lg:-translate-y-1/2 lg:-mr-6
                         flex-col gap-5 bg-[#F5EDDF]/85 backdrop-blur-md
                         border border-black/[0.06] px-6 py-6 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.15)]"
            >
              {TRUST_BADGES.map(({ icon: Icon, title, sub }, i) => (
                <div key={title} className="flex items-start gap-3 min-w-[190px]">
                  <span className="mt-[3px] text-[#1A1A1A]">
                    <Icon className="w-[16px] h-[16px]" strokeWidth={1.4} />
                  </span>
                  <div>
                    <div className="text-[13px] font-medium text-[#1A1A1A] leading-tight">{title}</div>
                    <div className="text-[11px] text-[#4A4A4A] mt-[2px] tracking-wide">{sub}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
