import { useState } from "react";
import { Mail, MapPin, Phone, Instagram, Facebook, Twitter } from "lucide-react";
import api, { formatApiError } from "@/lib/api";
import { toast } from "sonner";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const FAQS = [
  { q: "How can I track my order?", a: "You will receive an email with tracking details within 24 hours of dispatch." },
  { q: "Can I visit the apiary?", a: "Yes. We host small tours twice a month by appointment — write to us and we will arrange it." },
  { q: "Do you offer wholesale?", a: "We work with a small number of restaurants, cafés and stockists. Please email wholesale@honique.farm." },
  { q: "What is your return policy?", a: "Unopened jars can be returned within 30 days for a full refund." },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await api.post("/contact", form);
      toast.success("Message sent. We'll be in touch shortly.");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      toast.error(formatApiError(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div data-testid="contact-page" className="max-w-6xl mx-auto px-6 md:px-10 py-20">
      <p className="text-xs tracking-[0.32em] uppercase text-[#8A837A]">Contact</p>
      <h1 className="mt-6 font-serif text-5xl md:text-6xl text-[#2D2D2D] tracking-tight">Say hello.</h1>
      <p className="mt-6 max-w-xl text-[#4A3B32]/80 leading-relaxed">
        Whether you have a question, a curiosity, or a note about a jar — we love hearing from you.
      </p>

      <div className="mt-16 grid md:grid-cols-5 gap-14">
        <form onSubmit={submit} className="md:col-span-3 space-y-6" data-testid="contact-form">
          <div className="grid sm:grid-cols-2 gap-6">
            <label className="block">
              <span className="text-xs tracking-[0.22em] uppercase text-[#8A837A]">Name</span>
              <Input
                data-testid="contact-name"
                required
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className="mt-2 border-0 border-b border-[#E6E2D8] rounded-none bg-transparent focus-visible:ring-0 focus-visible:border-[#4A3B32] px-0"
              />
            </label>
            <label className="block">
              <span className="text-xs tracking-[0.22em] uppercase text-[#8A837A]">Email</span>
              <Input
                data-testid="contact-email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                className="mt-2 border-0 border-b border-[#E6E2D8] rounded-none bg-transparent focus-visible:ring-0 focus-visible:border-[#4A3B32] px-0"
              />
            </label>
          </div>
          <label className="block">
            <span className="text-xs tracking-[0.22em] uppercase text-[#8A837A]">Subject</span>
            <Input
              data-testid="contact-subject"
              required
              value={form.subject}
              onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
              className="mt-2 border-0 border-b border-[#E6E2D8] rounded-none bg-transparent focus-visible:ring-0 focus-visible:border-[#4A3B32] px-0"
            />
          </label>
          <label className="block">
            <span className="text-xs tracking-[0.22em] uppercase text-[#8A837A]">Message</span>
            <Textarea
              data-testid="contact-message"
              required
              rows={6}
              value={form.message}
              onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
              className="mt-2 border-0 border-b border-[#E6E2D8] rounded-none bg-transparent focus-visible:ring-0 focus-visible:border-[#4A3B32] px-0 resize-none"
            />
          </label>
          <button
            type="submit"
            disabled={busy}
            data-testid="contact-submit"
            className="hf-btn-primary rounded-full px-10 py-4 text-xs tracking-[0.28em] uppercase"
          >
            {busy ? "Sending…" : "Send Message"}
          </button>
        </form>

        <aside className="md:col-span-2 space-y-8">
          <div className="p-8 border border-[#E6E2D8] bg-[#FAF8F5]">
            <p className="text-xs tracking-[0.32em] uppercase text-[#8A837A]">Farm office</p>
            <ul className="mt-6 space-y-4 text-sm text-[#4A3B32]">
              <li className="flex gap-3 items-start"><MapPin size={16} className="text-[#E5A93B] mt-0.5" /> 12 Meadow Lane, Wiltshire, United Kingdom</li>
              <li className="flex gap-3 items-start"><Mail size={16} className="text-[#E5A93B] mt-0.5" /> hello@honique.farm</li>
              <li className="flex gap-3 items-start"><Phone size={16} className="text-[#E5A93B] mt-0.5" /> +44 (0)1225 000 0000</li>
            </ul>
            <div className="mt-6 flex items-center gap-4 text-[#4A3B32]">
              <a href="#" aria-label="Instagram" className="hover:text-[#E5A93B] transition-colors"><Instagram size={18} /></a>
              <a href="#" aria-label="Facebook" className="hover:text-[#E5A93B] transition-colors"><Facebook size={18} /></a>
              <a href="#" aria-label="Twitter" className="hover:text-[#E5A93B] transition-colors"><Twitter size={18} /></a>
            </div>
          </div>
        </aside>
      </div>

      {/* FAQ */}
      <section className="mt-24">
        <h2 className="font-serif text-3xl text-[#2D2D2D] tracking-tight">Frequently asked</h2>
        <Accordion type="single" collapsible className="mt-8 max-w-3xl">
          {FAQS.map((f, i) => (
            <AccordionItem key={i} value={`c-${i}`} className="border-b border-[#E6E2D8]">
              <AccordionTrigger className="font-serif text-lg text-[#2D2D2D] hover:no-underline py-5">{f.q}</AccordionTrigger>
              <AccordionContent className="text-[#4A3B32]/80 pb-5">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </div>
  );
}
