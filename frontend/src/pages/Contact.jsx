import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { Mail, MapPin, Phone } from 'lucide-react';

const Contact = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast('A little more please — name, email, and a note.');
      return;
    }
    setSent(true);
    toast('Your note is on its way to the farm.');
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setSent(false), 3500);
  };

  return (
    <main data-testid="contact-page" className="pt-32 pb-24">
      <section className="max-w-[1440px] mx-auto px-6 md:px-10">
        <p className="text-[10px] uppercase tracking-[0.32em] text-ink-soft mb-8">Contact · Write to us</p>
        <h1 className="font-serif-display text-6xl md:text-9xl leading-[0.95] max-w-5xl">
          Say hello. <span className="italic text-ink-soft">We answer slowly, </span>but we do answer.
        </h1>

        <div className="mt-20 grid grid-cols-12 gap-10">
          <div className="col-span-12 md:col-span-5 space-y-10">
            <div>
              <p className="text-[10px] uppercase tracking-[0.28em] text-ink-soft mb-3">Post</p>
              <p className="font-serif italic text-2xl leading-snug flex gap-2"><MapPin size={18} className="mt-1.5 shrink-0"/> N° 12 Meadow Lane<br />Vale of Bramley · OX7 3PL<br />United Kingdom</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.28em] text-ink-soft mb-3">Post-box</p>
              <p className="font-serif italic text-2xl flex items-center gap-2"><Mail size={18}/> hello@honiquefarms.co</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.28em] text-ink-soft mb-3">Telephone</p>
              <p className="font-serif italic text-2xl flex items-center gap-2"><Phone size={18}/> +44 (0)1993 555 011</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.28em] text-ink-soft mb-3">Hours</p>
              <p className="text-ink-soft leading-relaxed">Farm shop open Fri – Sun · 10 – 4<br />The bees keep their own hours.</p>
            </div>
          </div>

          <motion.form
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            onSubmit={submit}
            data-testid="contact-form"
            className="col-span-12 md:col-span-7 bg-parchment/60 rounded-[36px] p-8 md:p-14 border border-black/5 shadow-soft"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <label className="block">
                <span className="text-[10px] uppercase tracking-[0.28em] text-ink-soft">Your name</span>
                <input
                  data-testid="contact-name"
                  value={form.name}
                  onChange={(e)=>setForm(f=>({...f, name: e.target.value}))}
                  className="mt-2 w-full bg-transparent border-b border-ink/25 focus:border-ink outline-none font-serif italic text-2xl py-2 transition-colors"
                />
              </label>
              <label className="block">
                <span className="text-[10px] uppercase tracking-[0.28em] text-ink-soft">Your email</span>
                <input
                  data-testid="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(e)=>setForm(f=>({...f, email: e.target.value}))}
                  className="mt-2 w-full bg-transparent border-b border-ink/25 focus:border-ink outline-none font-serif italic text-2xl py-2 transition-colors"
                />
              </label>
            </div>
            <label className="block mt-8">
              <span className="text-[10px] uppercase tracking-[0.28em] text-ink-soft">A note</span>
              <textarea
                data-testid="contact-message"
                rows={5}
                value={form.message}
                onChange={(e)=>setForm(f=>({...f, message: e.target.value}))}
                className="mt-2 w-full bg-transparent border-b border-ink/25 focus:border-ink outline-none text-lg py-2 leading-relaxed transition-colors resize-none"
              />
            </label>
            <div className="mt-10 flex items-center justify-between">
              <p className="text-[11px] uppercase tracking-[0.24em] text-ink-soft">We reply within the week.</p>
              <button data-testid="contact-submit" className="h-12 px-8 rounded-full bg-ink text-cream text-[11px] uppercase tracking-[0.28em] hover:bg-amber transition-colors duration-500">Send letter</button>
            </div>
            {sent && <p data-testid="contact-success" className="mt-4 text-sm text-amber-deep">Thank you — we'll write back.</p>}
          </motion.form>
        </div>
      </section>
    </main>
  );
};

export default Contact;
