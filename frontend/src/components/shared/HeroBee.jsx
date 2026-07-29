import BeeIcon from "@/components/shared/BeeIcon";

// Realistic bee that crosses the hero once on page load, then rests
export default function HeroBee() {
  return (
    <div className="absolute inset-0 pointer-events-none z-[6] overflow-hidden" aria-hidden="true">
      <div className="hf-hero-bee">
        <BeeIcon size={22} />
      </div>
    </div>
  );
}
