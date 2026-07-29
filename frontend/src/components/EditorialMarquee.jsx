import React from 'react';
import Marquee from 'react-fast-marquee';

const EditorialMarquee = () => {
  return (
    <section data-testid="editorial-marquee" className="relative py-10 md:py-14 bg-sage/60 border-y border-black/5 overflow-hidden">
      <Marquee gradient={false} speed={28} pauseOnHover>
        <span className="editorial-marquee text-ink text-[9vw] md:text-[7vw] leading-none px-10">Slow harvest</span>
        <span className="editorial-marquee text-ink/30 text-[9vw] md:text-[7vw] leading-none px-10">·</span>
        <span className="editorial-marquee text-ink text-[9vw] md:text-[7vw] leading-none px-10">Small batch</span>
        <span className="editorial-marquee text-ink/30 text-[9vw] md:text-[7vw] leading-none px-10">·</span>
        <span className="editorial-marquee text-ink text-[9vw] md:text-[7vw] leading-none px-10 italic">Unhurried</span>
        <span className="editorial-marquee text-ink/30 text-[9vw] md:text-[7vw] leading-none px-10">·</span>
        <span className="editorial-marquee text-ink text-[9vw] md:text-[7vw] leading-none px-10">Since 1974</span>
        <span className="editorial-marquee text-ink/30 text-[9vw] md:text-[7vw] leading-none px-10">·</span>
      </Marquee>
    </section>
  );
};

export default EditorialMarquee;
