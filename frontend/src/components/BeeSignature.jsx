import { motion } from 'framer-motion';

// Realistic bee — inline SVG signature.
// Keeps craft high; renders crisp at any size.
export const BeeSVG = ({ className = '', size = 48 }) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* Wings */}
    <ellipse cx="22" cy="22" rx="12" ry="8" fill="#F5EDDF" stroke="#1A1A1A" strokeWidth="1" opacity="0.85" transform="rotate(-18 22 22)" />
    <ellipse cx="40" cy="22" rx="12" ry="8" fill="#F5EDDF" stroke="#1A1A1A" strokeWidth="1" opacity="0.85" transform="rotate(18 40 22)" />
    {/* Body */}
    <ellipse cx="32" cy="36" rx="14" ry="10" fill="#C5A059" />
    {/* Stripes */}
    <path d="M22 34 Q32 32 42 34 L42 38 Q32 36 22 38 Z" fill="#1A1A1A" />
    <path d="M23 41 Q32 44 41 41 L40 44 Q32 47 24 44 Z" fill="#1A1A1A" />
    {/* Head */}
    <circle cx="20" cy="34" r="5" fill="#1A1A1A" />
    {/* Antennae */}
    <path d="M18 30 Q16 26 14 24" stroke="#1A1A1A" strokeWidth="1" strokeLinecap="round" />
    <circle cx="14" cy="24" r="1" fill="#1A1A1A" />
    <path d="M21 29 Q22 25 22 22" stroke="#1A1A1A" strokeWidth="1" strokeLinecap="round" />
    <circle cx="22" cy="22" r="1" fill="#1A1A1A" />
    {/* Stinger */}
    <path d="M46 36 L50 36 L46 38 Z" fill="#1A1A1A" />
  </svg>
);

// Floating bee along a subtle dotted path — used in hero.
export const FlyingBee = ({ className = '' }) => (
  <div className={`pointer-events-none absolute ${className}`} aria-hidden="true">
    <svg
      className="absolute -left-4 -top-2 opacity-40"
      width="180"
      height="220"
      viewBox="0 0 180 220"
      fill="none"
    >
      <motion.path
        d="M 10 200 C 40 160, 20 120, 60 100 S 130 80, 100 30"
        stroke="#C5A059"
        strokeWidth="1.2"
        strokeDasharray="2 5"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2.6, ease: 'easeInOut' }}
      />
    </svg>
    <motion.div
      className="relative bee-float"
      initial={{ x: -6, y: 210, opacity: 0 }}
      whileInView={{ x: 92, y: 22, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 3.2, ease: [0.65, 0, 0.35, 1] }}
    >
      <BeeSVG size={42} />
    </motion.div>
  </div>
);
