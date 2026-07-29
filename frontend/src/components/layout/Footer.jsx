import { Link } from "react-router-dom";
import { Instagram, Facebook, Twitter } from "lucide-react";
import { useState } from "react";
import api, { formatApiError } from "@/lib/api";
import { toast } from "sonner";
import BeeIcon from "@/components/shared/BeeIcon";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);

  const onSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return;
    setBusy(true);
    try {
      await api.post("/newsletter", { email });
      toast.success("You're on the list. Welcome to the hive.");
      setEmail("");
    } catch (err) {
      toast.error(formatApiError(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <footer className="relative mt-24 bg-[#2A4B3C] text-[#FDFBF7]">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 grid gap-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <span className="text-[#E5A93B]"><BeeIcon size={32} /></span>
            <span className="font-serif text-2xl tracking-[0.18em]">HONIQUE</span>
          </div>
          <p className="mt-6 font-serif text-3xl leading-tight max-w-md">
            Hive to Home. Slow, unhurried honey from our family apiary.
          </p>
          <form onSubmit={onSubscribe} className="mt-8 flex max-w-md border-b border-[#FDFBF7]/40 focus-within:border-[#E5A93B] transition-colors">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              data-testid="newsletter-input"
              className="flex-1 bg-transparent py-3 text-sm placeholder:text-[#FDFBF7]/50 focus:outline-none"
            />
            <button
              type="submit"
              disabled={busy}
              data-testid="newsletter-submit"
              className="text-xs tracking-[0.28em] uppercase text-[#E5A93B] hover:text-[#FDFBF7] transition-colors px-3"
            >
              {busy ? "…" : "Subscribe"}
            </button>
          </form>
        </div>

        <div>
          <h4 className="text-xs tracking-[0.28em] uppercase text-[#FDFBF7]/70 mb-6">Shop</h4>
          <ul className="space-y-3 text-sm">
            <li><Link to="/shop" className="hover:text-[#E5A93B] transition-colors">All Honey</Link></li>
            <li><Link to="/shop?category=Raw" className="hover:text-[#E5A93B] transition-colors">Raw</Link></li>
            <li><Link to="/shop?category=Single%20Origin" className="hover:text-[#E5A93B] transition-colors">Single Origin</Link></li>
            <li><Link to="/shop?category=Reserve" className="hover:text-[#E5A93B] transition-colors">Reserve</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs tracking-[0.28em] uppercase text-[#FDFBF7]/70 mb-6">Company</h4>
          <ul className="space-y-3 text-sm">
            <li><Link to="/about" className="hover:text-[#E5A93B] transition-colors">Our Story</Link></li>
            <li><Link to="/contact" className="hover:text-[#E5A93B] transition-colors">Contact</Link></li>
            <li><Link to="/account" className="hover:text-[#E5A93B] transition-colors">Account</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[#FDFBF7]/10">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs tracking-[0.22em] uppercase text-[#FDFBF7]/60">© {new Date().getFullYear()} Honique Farms · Hive to Home</p>
          <div className="flex items-center gap-4 text-[#FDFBF7]/70">
            <a href="#" aria-label="Instagram" className="hover:text-[#E5A93B] transition-colors"><Instagram size={16} /></a>
            <a href="#" aria-label="Facebook" className="hover:text-[#E5A93B] transition-colors"><Facebook size={16} /></a>
            <a href="#" aria-label="Twitter" className="hover:text-[#E5A93B] transition-colors"><Twitter size={16} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
