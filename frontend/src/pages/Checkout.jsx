import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { toast } from 'sonner';
import { ArrowLeft } from 'lucide-react';

const Checkout = () => {
  const { items, subtotal, clear } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', address: '', city: '', country: 'United Kingdom', postcode: '', card: '' });
  const [placing, setPlacing] = useState(false);
  const [done, setDone] = useState(false);
  const shipping = subtotal > 60 || subtotal === 0 ? 0 : 6;
  const total = subtotal + shipping;

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = (e) => {
    e.preventDefault();
    if (items.length === 0) { toast('Your basket is quiet.'); return; }
    for (const k of ['name','email','address','city','postcode','card']) {
      if (!form[k]) { toast('Please fill in every field.'); return; }
    }
    setPlacing(true);
    setTimeout(() => {
      setPlacing(false);
      setDone(true);
      clear();
      toast('Order placed', { description: 'This is a mock checkout — no charge was made.' });
    }, 1400);
  };

  if (done) {
    return (
      <main data-testid="checkout-success" className="pt-40 pb-32 min-h-screen">
        <section className="max-w-[900px] mx-auto px-6 text-center">
          <p className="text-[10px] uppercase tracking-[0.32em] text-ink-soft mb-8">Confirmation · N° {Math.floor(Math.random()*90000+10000)}</p>
          <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="font-serif-display text-6xl md:text-8xl leading-[0.98]">
            Thank you.<br /><span className="italic text-ink-soft">A note is on its way.</span>
          </motion.h1>
          <p className="mt-8 text-ink-soft text-lg max-w-lg mx-auto">This was a mock checkout — no charge was made. In production your jars would leave the farm within three days, wrapped in unbleached paper.</p>
          <Link to="/shop" className="inline-block mt-12 px-8 h-12 leading-[3rem] rounded-full bg-ink text-cream text-[11px] uppercase tracking-[0.28em] hover:bg-amber transition-colors duration-500">Return to the shop</Link>
        </section>
      </main>
    );
  }

  return (
    <main data-testid="checkout-page" className="pt-28 pb-24">
      <section className="max-w-[1440px] mx-auto px-6 md:px-10">
        <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-ink-soft hover:text-ink transition-colors mb-8">
          <ArrowLeft size={14}/> Back
        </button>
        <div className="grid grid-cols-12 gap-10">
          <div className="col-span-12 md:col-span-7">
            <p className="text-[10px] uppercase tracking-[0.32em] text-ink-soft mb-6">Checkout · Mock</p>
            <h1 className="font-serif-display text-6xl md:text-7xl leading-[0.98] mb-12">Almost there.</h1>
            <form onSubmit={submit} data-testid="checkout-form" className="space-y-10">
              <fieldset>
                <legend className="text-[10px] uppercase tracking-[0.28em] text-ink-soft mb-4">Contact</legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <input data-testid="co-name" placeholder="Full name" value={form.name} onChange={(e)=>set('name', e.target.value)} className="bg-transparent border-b border-ink/25 focus:border-ink outline-none py-3 text-lg font-serif italic transition-colors" />
                  <input data-testid="co-email" type="email" placeholder="Email" value={form.email} onChange={(e)=>set('email', e.target.value)} className="bg-transparent border-b border-ink/25 focus:border-ink outline-none py-3 text-lg font-serif italic transition-colors" />
                </div>
              </fieldset>
              <fieldset>
                <legend className="text-[10px] uppercase tracking-[0.28em] text-ink-soft mb-4">Ship to</legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <input data-testid="co-address" placeholder="Address" value={form.address} onChange={(e)=>set('address', e.target.value)} className="bg-transparent border-b border-ink/25 focus:border-ink outline-none py-3 text-lg font-serif italic transition-colors sm:col-span-2" />
                  <input data-testid="co-city" placeholder="City" value={form.city} onChange={(e)=>set('city', e.target.value)} className="bg-transparent border-b border-ink/25 focus:border-ink outline-none py-3 text-lg font-serif italic transition-colors" />
                  <input data-testid="co-postcode" placeholder="Postcode" value={form.postcode} onChange={(e)=>set('postcode', e.target.value)} className="bg-transparent border-b border-ink/25 focus:border-ink outline-none py-3 text-lg font-serif italic transition-colors" />
                  <input data-testid="co-country" placeholder="Country" value={form.country} onChange={(e)=>set('country', e.target.value)} className="bg-transparent border-b border-ink/25 focus:border-ink outline-none py-3 text-lg font-serif italic transition-colors sm:col-span-2" />
                </div>
              </fieldset>
              <fieldset>
                <legend className="text-[10px] uppercase tracking-[0.28em] text-ink-soft mb-4">Payment · Demo only</legend>
                <input data-testid="co-card" placeholder="4242 4242 4242 4242" value={form.card} onChange={(e)=>set('card', e.target.value)} className="w-full bg-transparent border-b border-ink/25 focus:border-ink outline-none py-3 text-lg font-serif italic transition-colors tracking-widest" />
                <p className="text-[11px] text-ink-soft mt-2">This is a UI-only demo. No real payment will be processed.</p>
              </fieldset>
              <button data-testid="co-place-order" disabled={placing} className="h-14 px-10 rounded-full bg-ink text-cream text-[11px] uppercase tracking-[0.28em] hover:bg-amber transition-colors duration-500 disabled:opacity-60">
                {placing ? 'Placing order…' : `Place order · $${total.toFixed(0)}`}
              </button>
            </form>
          </div>

          <aside className="col-span-12 md:col-span-4 md:col-start-9" data-testid="checkout-summary">
            <div className="md:sticky md:top-28 bg-parchment/60 rounded-[32px] p-8 border border-black/5">
              <p className="text-[10px] uppercase tracking-[0.28em] text-ink-soft mb-4">Order summary</p>
              <ul className="divide-y divide-ink/10">
                {items.length === 0 && <li className="py-4 text-ink-soft italic">Your basket is empty.</li>}
                {items.map((it) => (
                  <li key={it.id} className="py-4 flex gap-4">
                    <div className="w-14 h-16 overflow-hidden rounded-xl bg-cream shrink-0"><img src={it.image} alt={it.name} className="w-full h-full object-cover"/></div>
                    <div className="flex-1">
                      <p className="font-serif text-lg">{it.name}</p>
                      <p className="text-[11px] uppercase tracking-[0.22em] text-ink-soft">Qty {it.qty} · {it.weight}</p>
                    </div>
                    <p className="font-serif tabular-nums">${(it.price*it.qty).toFixed(0)}</p>
                  </li>
                ))}
              </ul>
              <div className="mt-6 space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-ink-soft">Subtotal</span><span className="tabular-nums">${subtotal.toFixed(0)}</span></div>
                <div className="flex justify-between"><span className="text-ink-soft">Shipping</span><span className="tabular-nums">{shipping === 0 ? 'Free' : `$${shipping}`}</span></div>
                <div className="flex justify-between pt-4 border-t border-ink/15 mt-3">
                  <span className="font-serif text-2xl">Total</span>
                  <span className="font-serif text-2xl tabular-nums">${total.toFixed(0)}</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
};

export default Checkout;
