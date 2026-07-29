import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { toast } from 'sonner';
import { HOME } from '@/constants/testIds';
import { api } from '@/lib/api';

export const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      toast.error('Please enter a valid email');
      return;
    }
    setLoading(true);
    try {
      const r = await api.post('/newsletter', { email });
      if (r.data.already_subscribed) {
        toast('You&apos;re already on the list — thank you.');
      } else {
        toast.success('Welcome. One jar closer.');
      }
      setEmail('');
    } catch (err) {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="newsletter"
      data-testid={HOME.newsletterSection}
      className="relative py-24 md:py-32 bg-[#EFE6D5]"
    >
      <div className="max-w-[80rem] mx-auto px-6 md:px-10 text-center">
        <div className="flex items-center gap-3 mb-8 justify-center">
          <span className="w-8 h-px bg-[#C5A059]" />
          <span className="overline">Letters — Chapter 09</span>
          <span className="w-8 h-px bg-[#C5A059]" />
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1, ease: [0.65, 0, 0.35, 1] }}
          className="font-serif-editorial text-[40px] sm:text-[52px] md:text-[68px] leading-[1.02] tracking-tight text-[#1A1A1A] max-w-[900px] mx-auto"
        >
          Quiet notes from<br />
          <span className="italic text-[#C5A059]">the hive.</span>
        </motion.h2>

        <p className="mt-8 max-w-lg mx-auto text-[15px] text-[#4A4A4A] leading-[1.85]">
          Slow letters. Small releases. No noise — we promise.
        </p>

        <form
          onSubmit={submit}
          className="mt-12 max-w-lg mx-auto flex items-center gap-2 border-b border-black/25 pb-3"
        >
          <input
            data-testid={HOME.newsletterInput}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            className="flex-1 bg-transparent outline-none text-[15px] py-3 text-[#1A1A1A] placeholder:text-[#4A4A4A]/60"
          />
          <button
            data-testid={HOME.newsletterSubmit}
            type="submit"
            disabled={loading}
            aria-label="Subscribe"
            className="btn-lift w-11 h-11 rounded-full bg-[#1A1A1A] text-[#F5EDDF] flex items-center justify-center hover:bg-[#C5A059] disabled:opacity-60"
          >
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </form>

        <p className="mt-6 text-[11px] tracking-[0.22em] uppercase text-[#4A4A4A]">
          We&apos;ll never share your email.
        </p>
      </div>
    </section>
  );
};
