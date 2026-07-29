import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { ArrowRight } from 'lucide-react';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!email || !/.+@.+\..+/.test(email)) {
      toast('Please enter a valid email.');
      return;
    }
    setSent(true);
    toast('Welcome to the meadow', { description: 'We will write once a season — never oftener.' });
    setEmail('');
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section id="letters" data-testid="newsletter-section" className="relative py-24 md:py-32 bg-cream overflow-hidden">
      <div aria-hidden className="absolute -top-16 right-1/4 w-96 h-96 rounded-full bg-sage/60 blur-3xl animate-drift-slow" />
      <div className="relative max-w-[1000px] mx-auto px-6 md:px-10 text-center">
        <p className="text-[10px] uppercase tracking-[0.32em] text-ink-soft mb-8">Letters from the farm · N° 06</p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="font-serif-display text-5xl md:text-8xl leading-[0.95]"
        >
          A quiet note,<br /><span className="italic text-ink-soft">four times a year.</span>
        </motion.h2>
        <p className="mt-8 text-ink-soft text-lg leading-relaxed max-w-[560px] mx-auto">
          Season openings, small essays from the apiary, first access to limited jars. No noise. Unsubscribe with one click, we won't take it personally.
        </p>

        <form onSubmit={submit} data-testid="newsletter-form" className="mt-12 max-w-[520px] mx-auto">
          <div className="relative flex items-end gap-4 border-b border-ink/25 focus-within:border-ink transition-colors pb-3">
            <label htmlFor="nl-email" className="sr-only">Email address</label>
            <input
              id="nl-email"
              data-testid="newsletter-email-input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@address"
              className="flex-1 bg-transparent outline-none font-serif italic text-2xl placeholder:text-ink/30"
              required
            />
            <button
              type="submit"
              data-testid="newsletter-submit-btn"
              className="group h-11 w-11 rounded-full bg-ink text-cream flex items-center justify-center hover:bg-amber transition-colors duration-500"
              aria-label="Subscribe"
            >
              <ArrowRight size={16} strokeWidth={1.5} className="transition-transform duration-500 group-hover:translate-x-0.5"/>
            </button>
          </div>
          {sent && <p data-testid="newsletter-success" className="mt-4 text-sm text-amber-deep">Thank you — see you at the next harvest.</p>}
        </form>
      </div>
    </section>
  );
};

export default Newsletter;
