import React, { useEffect } from 'react';
import BrandStory from '../components/BrandStory';
import Manifesto from '../components/Manifesto';
import Testimonials from '../components/Testimonials';

const About = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <main data-testid="about-page" className="pt-32">
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 pb-16 md:pb-24">
        <p className="text-[10px] uppercase tracking-[0.32em] text-ink-soft mb-8">About · Honique Farms</p>
        <h1 className="font-serif-display text-7xl md:text-[10rem] leading-[0.92]">
          Fifty years <span className="italic text-ink-soft">of the same,</span><br /> slow question.
        </h1>
        <p className="mt-10 max-w-2xl text-ink-soft text-xl leading-relaxed">
          What is honey allowed to be when nobody rushes it? Everything we make is our answer.
        </p>
      </section>
      <BrandStory />
      <Manifesto />
      <Testimonials />
    </main>
  );
};

export default About;
