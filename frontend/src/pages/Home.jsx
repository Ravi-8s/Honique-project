import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Leaf, ShieldCheck, HandHeart, Sparkles, MapPin, Plus } from "lucide-react";
import { toast } from "sonner";
import api from "@/lib/api";
import BeeIcon from "@/components/shared/BeeIcon";
import { useCart } from "@/context/CartContext";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const JOURNEY = [
  { label: "Flower", body: "It begins with the flower. Nectar gathered from the natural world, on the bee's own terms." },
  { label: "Bee", body: "Bees do what bees do — quietly, unhurried, following a rhythm older than us." },
  { label: "Hive", body: "Honey ripens inside the hive: patient, undisturbed, complete on its own." },
  { label: "Harvest", body: "Gathered with care, so nothing that makes honey honey is lost along the way." },
  { label: "Home", body: "Sealed with intention and sent your way. From the hive to your home." },
];

const TESTIMONIALS = [
  { name: "Amelia R.", place: "London", quote: "Every jar feels like a small ritual — one I look forward to each morning." },
  { name: "Jonas K.", place: "Copenhagen", quote: "The packaging is museum-grade. And you can taste the difference the moment it hits your spoon." },
  { name: "Priya S.", place: "Bengaluru", quote: "It has become our family staple. Warm, honest and deeply comforting." },
];

const FAQS = [
  { q: "Is your honey pure?", a: "Yes. Nothing is added and nothing is taken away. Just honey, exactly as the bees made it." },
  { q: "How do you care for the bees?", a: "Everything we do starts with the wellbeing of the colony. We follow the pace of the hive, not the other way around." },
  { q: "How long does honey keep?", a: "Indefinitely, when stored away from direct sunlight. Natural crystallisation is a sign of purity, not spoilage." },
  { q: "Do you ship internationally?", a: "Yes — we deliver worldwide, with complimentary shipping on orders over $60." },
];

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const { addItem } = useCart();

  useEffect(() => {
    api.get("/products").then(({ data }) => {
      setFeatured(data.filter((p) => p.featured).slice(0, 4));
    }).catch(() => {});
  }, []);

  return (
    <div data-testid="home-page">
      {/* HERO — editorial split: cream content left, imagery + trust card right */}
      <section className="relative overflow-hidden bg-[#FDFBF7]">
        <div className="max-w-[1440px] mx-auto grid lg:grid-cols-12 gap-0 lg:min-h-[calc(100vh-80px)]">
          {/* LEFT */}
          <div className="lg:col-span-6 relative flex items-center px-6 md:px-10 lg:pl-16 lg:pr-8 py-16 lg:py-24">
            <div className="max-w-xl hf-fade-up relative">
              <h1 className="font-serif text-6xl md:text-7xl lg:text-[6.25rem] leading-[0.98] tracking-tight text-[#2D2D2D]">
                Pure honey.
              </h1>
              <p className="mt-4 font-serif italic text-5xl md:text-6xl lg:text-[5.25rem] leading-[1.02] tracking-tight text-[#B8862F]">
                From our hives
                <br />
                to your home.
              </p>
              <p className="mt-10 text-lg text-[#4A3B32]/80 max-w-md leading-relaxed">
                Natural honey, made with care. Because the best things in life should be simple.
              </p>
              <div className="mt-12 flex items-center gap-6 flex-wrap">
                <Link
                  to="/shop"
                  data-testid="hero-shop-button"
                  className="hf-btn-primary group inline-flex items-center gap-3 rounded-full px-8 py-4 text-[11px] tracking-[0.32em] uppercase"
                >
                  Shop Honey <ArrowRight size={16} className="hf-cta-arrow" />
                </Link>
                <Link
                  to="/about"
                  data-testid="hero-story-button"
                  className="text-[11px] tracking-[0.32em] uppercase text-[#4A3B32] border-b-2 border-[#E5A93B] pb-1 hover:text-[#E5A93B] transition-colors duration-500"
                >
                  Our Story
                </Link>
              </div>
            </div>

            {/* Bee + flight-path suggesting a route to the jar */}
            <div className="hidden lg:block absolute right-0 top-[46%] w-40 h-56 pointer-events-none" aria-hidden="true">
              <svg viewBox="0 0 160 220" fill="none" className="absolute inset-0 w-full h-full text-[#E5A93B]">
                <path
                  d="M 5 10 Q 60 40, 30 80 Q 0 120, 60 140 Q 120 160, 70 200"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeDasharray="3 6"
                  strokeLinecap="round"
                  opacity="0.55"
                />
              </svg>
              <span className="absolute top-6 left-6 text-[#4A3B32] hf-bee">
                <BeeIcon size={22} />
              </span>
            </div>
          </div>

          {/* RIGHT */}
          <div className="lg:col-span-6 relative min-h-[520px] lg:min-h-full pt-24 lg:pt-6 pb-6 pr-4 md:pr-6 lg:pr-10 pl-4 lg:pl-0">
            <div className="relative h-full overflow-hidden rounded-tl-[6rem] rounded-bl-[9rem] rounded-tr-[1.5rem] rounded-br-[1.5rem] shadow-[0_20px_60px_rgba(45,45,45,0.10)]">
              <img
                src="https://images.unsplash.com/photo-1587049352851-8d4e89133924?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwxfHxob25leSUyMGphcnxlbnwwfHx8fDE3ODUzMTY3MzN8MA&ixlib=rb-4.1.0&q=90"
                alt="Honey jar on rustic wood"
                className="w-full h-full object-cover hf-kenburns"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#4A3B32]/10 via-transparent to-transparent" />
            </div>

            {/* Floating trust card */}
            <aside
              data-testid="hero-trust-card"
              className="hf-reveal absolute z-20 right-6 md:right-10 lg:right-14 top-1/2 -translate-y-1/2 bg-[#FDFBF7] border border-[#E6E2D8] p-6 md:p-7 w-[240px] md:w-[280px] shadow-[0_20px_60px_rgba(45,45,45,0.10)]"
            >
              {[
                { icon: <Leaf size={16} strokeWidth={1.5} />, title: "100% Natural", body: "Nothing added" },
                { icon: <HandHeart size={16} strokeWidth={1.5} />, title: "Bee Care", body: "Ethical beekeeping" },
                { icon: <Sparkles size={16} strokeWidth={1.5} />, title: "Small Batch", body: "Made with care" },
                { icon: <MapPin size={16} strokeWidth={1.5} />, title: "Hive to Home", body: "Thoughtfully delivered" },
              ].map((t, i) => (
                <div
                  key={t.title}
                  className={`flex items-start gap-3 ${i > 0 ? "pt-4 mt-4 border-t border-[#E6E2D8]" : ""}`}
                >
                  <span className="text-[#E5A93B] pt-0.5">{t.icon}</span>
                  <div>
                    <p className="text-sm font-serif text-[#2D2D2D] leading-tight">{t.title}</p>
                    <p className="text-xs text-[#8A837A] mt-1">{t.body}</p>
                  </div>
                </div>
              ))}
            </aside>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS — horizontal editorial cards, designed for two */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pt-16 md:pt-20 pb-24 md:pb-28 border-t border-[#E6E2D8]">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <p className="text-xs tracking-[0.42em] uppercase text-[#E5A93B]">Our Honey</p>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl text-[#2D2D2D] tracking-tight">Two expressions. One promise.</h2>
          </div>
          <Link
            to="/shop"
            data-testid="featured-view-all"
            className="hf-cta-link inline-flex items-center gap-3 text-[11px] tracking-[0.28em] uppercase text-[#4A3B32] border-b border-[#4A3B32] pb-1 hover:text-[#E5A93B] hover:border-[#E5A93B] transition-colors duration-500"
          >
            View all <ArrowRight size={14} className="hf-cta-arrow" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {featured.map((p, i) => (
            <article
              key={p.id}
              data-testid={`featured-card-${p.slug}`}
              className="group flex bg-[#FAF8F5] border border-[#E6E2D8] overflow-hidden transition-shadow duration-500 hover:shadow-[0_24px_60px_rgba(45,45,45,0.08)]"
              style={{ animation: `hfReveal 700ms ${i * 100}ms cubic-bezier(0.2, 0.7, 0.2, 1) both` }}
            >
              <Link to={`/product/${p.slug}`} className="relative w-2/5 shrink-0 overflow-hidden bg-[#FDFBF7]">
                <img
                  src={p.image}
                  alt={p.name}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                />
              </Link>
              <div className="flex-1 p-6 md:p-8 flex flex-col min-h-[280px]">
                <Link to={`/product/${p.slug}`}>
                  <h3 className="font-serif text-2xl md:text-3xl text-[#2D2D2D] group-hover:text-[#4A3B32] transition-colors">{p.name}</h3>
                </Link>
                {p.tagline && (
                  <p className="mt-2 text-[11px] tracking-[0.28em] uppercase text-[#E5A93B]">{p.tagline}</p>
                )}
                <p className="mt-4 text-sm text-[#4A3B32]/80 leading-relaxed line-clamp-3">
                  {p.description}
                </p>
                <div className="mt-auto pt-6 flex items-end justify-between">
                  <div>
                    <p className="text-[10px] tracking-[0.28em] uppercase text-[#8A837A]">{p.weight}</p>
                    <p className="font-serif text-2xl text-[#4A3B32] mt-1">${p.price.toFixed(2)}</p>
                  </div>
                  <button
                    type="button"
                    data-testid={`featured-add-${p.slug}`}
                    onClick={() => {
                      addItem(p);
                      toast.success(`${p.name} added to cart`);
                    }}
                    aria-label={`Add ${p.name} to cart`}
                    className="w-11 h-11 rounded-full bg-[#2D2D2D] text-[#FDFBF7] flex items-center justify-center hover:bg-[#E5A93B] transition-colors duration-500"
                  >
                    <Plus size={18} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* WHY */}
      <section className="bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-32 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-xs tracking-[0.32em] uppercase text-[#8A837A]">Why Honique</p>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl text-[#2D2D2D] leading-tight tracking-tight">
              A quieter promise, kept in every jar.
            </h2>
            <p className="mt-6 text-[#4A3B32]/80 max-w-md leading-relaxed">
              We keep things simple. Honey — made by bees, sealed close to the source, and shared with you exactly as it is.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { icon: <Leaf size={20} />, title: "Pure Honey", body: "Nothing added. Nothing taken away." },
              { icon: <HandHeart size={20} />, title: "Bee Care", body: "Bees come first. We follow their pace, always." },
              { icon: <Sparkles size={20} />, title: "From the Hive", body: "Sealed close to source, so every jar tastes as it should." },
              { icon: <ShieldCheck size={20} />, title: "Quiet Trust", body: "We only tell you what we can stand behind, jar by jar." },
            ].map((f) => (
              <div key={f.title} className="p-8 border border-[#E6E2D8] bg-[#FDFBF7] transition-colors duration-500 hover:bg-[#FAF8F5]">
                <span className="text-[#E5A93B]">{f.icon}</span>
                <h3 className="mt-4 font-serif text-xl text-[#2D2D2D]">{f.title}</h3>
                <p className="mt-2 text-sm text-[#8A837A] leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* JOURNEY */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-32">
        <div className="max-w-2xl">
          <p className="text-xs tracking-[0.32em] uppercase text-[#8A837A]">The Journey</p>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl text-[#2D2D2D] leading-tight tracking-tight">Hive to Home, in five careful acts.</h2>
        </div>
        <div className="mt-16 grid md:grid-cols-5 gap-12 md:gap-8 relative">
          <div className="hidden md:block absolute top-8 left-[10%] right-[10%] hf-dashed" />
          {JOURNEY.map((step, i) => (
            <div key={step.label} className="relative hf-journey-step" style={{ animation: `hfReveal 800ms ${i * 90}ms cubic-bezier(0.2, 0.7, 0.2, 1) both` }}>
              <div className="hf-hex-badge mx-auto">
                <span className="font-serif text-2xl text-[#4A3B32]">{i + 1}</span>
              </div>
              <h3 className="mt-6 font-serif text-xl text-[#2D2D2D] text-center">{step.label}</h3>
              <p className="mt-3 text-sm text-[#8A837A] text-center leading-relaxed max-w-[22ch] mx-auto">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SPLIT IMAGE STORY */}
      <section className="relative bg-[#2A4B3C] text-[#FDFBF7]">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2">
          <div className="relative min-h-[420px]">
            <img
              src="https://images.unsplash.com/photo-1590334280249-a8f0c9f46a1b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA3MDR8MHwxfHNlYXJjaHw0fHxiZWVrZWVwZXIlMjBoYXJ2ZXN0aW5nJTIwaG9uZXklMjBuYXR1cmV8ZW58MHx8fHwxNzg1MzE2NzEwfDA&ixlib=rb-4.1.0&q=85"
              alt="Beekeeper with frame"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="p-12 md:p-20 flex flex-col justify-center">
            <p className="text-xs tracking-[0.32em] uppercase text-[#E5A93B]">Our Commitment</p>
            <h2 className="mt-6 font-serif text-4xl md:text-5xl leading-tight tracking-tight">
              We measure success in the care behind every jar.
            </h2>
            <p className="mt-6 text-[#FDFBF7]/80 leading-relaxed max-w-md">
              We take only what the hive can spare. Everything else about how we work — the way we tend our bees, the way each jar is sealed — follows quietly from that single principle.
            </p>
            <Link to="/about" data-testid="commitment-link" className="hf-cta-link mt-10 inline-flex items-center gap-3 text-xs tracking-[0.28em] uppercase text-[#E5A93B] border-b border-[#E5A93B] pb-1 self-start hover:text-[#FDFBF7] hover:border-[#FDFBF7] transition-colors duration-500">
              Read our story <ArrowRight size={14} className="hf-cta-arrow" />
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-32">
        <p className="text-xs tracking-[0.32em] uppercase text-[#8A837A] text-center">Kind Words</p>
        <h2 className="mt-4 font-serif text-4xl md:text-5xl text-[#2D2D2D] text-center tracking-tight">From the tables of our customers.</h2>
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className="p-10 border border-[#E6E2D8] bg-[#FDFBF7]">
              <blockquote className="font-serif text-xl text-[#2D2D2D] leading-relaxed">"{t.quote}"</blockquote>
              <figcaption className="mt-8 text-xs tracking-[0.28em] uppercase text-[#8A837A]">— {t.name}, {t.place}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#FAF8F5]">
        <div className="max-w-4xl mx-auto px-6 md:px-10 py-24 md:py-32">
          <p className="text-xs tracking-[0.32em] uppercase text-[#8A837A] text-center">Questions</p>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl text-[#2D2D2D] text-center tracking-tight">Considered answers.</h2>
          <Accordion type="single" collapsible className="mt-12" data-testid="home-faq">
            {FAQS.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-b border-[#E6E2D8]">
                <AccordionTrigger data-testid={`faq-trigger-${i}`} className="font-serif text-xl text-[#2D2D2D] hover:no-underline hover:text-[#4A3B32] transition-colors py-6">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-[#4A3B32]/80 leading-relaxed pb-6">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </div>
  );
}
