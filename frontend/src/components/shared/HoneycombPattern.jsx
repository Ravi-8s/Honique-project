export default function HoneycombPattern({ className = "", opacity = 0.1 }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 hf-honeycomb ${className}`}
      style={{ opacity }}
    />
  );
}
