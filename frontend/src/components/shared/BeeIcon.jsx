// A minimal, elegant SVG bee icon — realistic silhouette, not cartoonish
export default function BeeIcon({ className = "", size = 28 }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
    >
      {/* Wings */}
      <ellipse cx="22" cy="22" rx="12" ry="7" fill="currentColor" opacity="0.18" />
      <ellipse cx="42" cy="22" rx="12" ry="7" fill="currentColor" opacity="0.18" />
      {/* Body */}
      <ellipse cx="32" cy="36" rx="14" ry="10" fill="#4A3B32" />
      {/* Stripes */}
      <path d="M22 32 q10 -8 20 0" stroke="#E5A93B" strokeWidth="3" fill="none" strokeLinecap="round"/>
      <path d="M22 40 q10 8 20 0" stroke="#E5A93B" strokeWidth="3" fill="none" strokeLinecap="round"/>
      {/* Head */}
      <circle cx="47" cy="34" r="4.5" fill="#2D2D2D" />
    </svg>
  );
}
