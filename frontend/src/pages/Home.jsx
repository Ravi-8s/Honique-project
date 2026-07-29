import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Leaf, ShieldCheck, HandHeart, Sparkles } from "lucide-react";
import api from "@/lib/api";
import ProductCard from "@/components/shared/ProductCard";
import HoneycombPattern from "@/components/shared/HoneycombPattern";
import BeeIcon from "@/components/shared/BeeIcon";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const JOURNEY = [
  { label: "Flower", body: "Wildflower meadows selected for pollen diversity and pesticide-free soil." },
  { label: "Bee",    body: "Native colonies foraging within a two-kilometre radius of our hives." },
  { label: "Hive",   body: "Cedar-lined boxes, hand-inspected each morning by our beekeepers." },
  { label: "Harvest",body: "Small-batch, cold-pressed, unheated — never above 40°C." },
  { label: "Home",   body: "Sealed in amber glass and delivered to your table within thirty days." },
];

const TESTIMONIALS = [
  { name: "Amelia R.", place: "London",   quote: "The Manuka Reserve is unlike any honey I've tasted. Every jar feels like a small ritual." },
  { name: "Jonas K.",  place: "Copenhagen", quote: "You can taste the wildflowers. The packaging is museum-grade. This is the real thing." },
  { name: "Priya S.",  place: "Bengaluru", quote: "The Wildflower Raw is our family staple now. Deeply floral, deeply comforting." },
];

const FAQS = [
  { q: "Is your honey raw and unfiltered?", a: "Yes. Every jar is cold-extracted below 40°C and lightly strained to preserve pollen, enzymes and aroma." },
  { q: "Where do the bees forage?", a: "Within a two-kilometre radius of our family apiary, across certified pesticide-free meadows and forested hills." },
  { q: "How long does honey keep?", a: "Indefinitely, when stored away from direct sunlight. Natural crystallisation is a sign of purity." },
  { q: "Do you ship internationally?", a: "Yes. Complimentary shipping is included on orders over $60 worldwide." },
];

export default function Home() {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    api.get("/products").then(({ data }) => {
      setFeatured(data.filter((p) => p.featured).slice(0, 4));
    }).catch(() => {});
  }, []);

  return (
    <div data-testid="home-page">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="grid md:grid-cols-12 gap-0 min-h-[calc(100vh-104px)]">
          <div className="md:col-span-6 relative flex items-center px-6 md:px-16 py-16 md:py-0 z-10">
            <HoneycombPattern opacity={0.08} />
            <div className="relative hf-fade-up max-w-xl">
              <div className="flex items-center gap-3 text-xs tracking-[0.32em] uppercase text-[#8A837A]">
                <span className="w-8 h-px bg-[#E5A93B]" />
                <span>Est. 2014 · Family Apiary</span>
              </div>
              <h1 className="font-serif mt-8 text-5xl md:text-6xl lg:text-7xl leading-[1.02] text-[#2D2D2D] tracking-tight">
                Slow honey,<br/>
                <span className="italic text-[#4A3B32]">gathered gently.</span>
              </h1>
              <p className="mt-8 text-lg text-[#4A3B32]/80 leading-relaxed max-w-md">
                Cold-pressed, unfiltered honey from a single family apiary. From the hive to your home in thirty days or less.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link
                  to="/shop"
                  data-testid="hero-shop-button"
                  className="hf-btn-primary inline-flex items-center gap-3 rounded-full px-8 py-4 text-xs tracking-[0.28em] uppercase"
                >
                  Shop the Collection <ArrowRight size={16} />
                </Link>
                <Link
                  to="/about"
                  data-testid="hero-story-button"
                  className="text-xs tracking-[0.28em] uppercase text-[#4A3B32] border-b border-[#4A3B32] pb-1 hover:text-[#E5A93B] hover:border-[#E5A93B] transition-colors"
                >
                  Our Story
                </Link>
              </div>
              <div className="mt-14 grid grid-cols-3 gap-8 max-w-md">
                {[
                  { k: "42", l: "hive colonies" },
                  { k: "18mo", l: "cellar aged" },
                  { k: "40°C", l: "max temperature" },
                ].map((s) => (
                  <div key={s.l}>
                    <div className="font-serif text-3xl text-[#4A3B32]">{s.k}</div>
                    <div className="text-[10px] tracking-[0.28em] uppercase text-[#8A837A] mt-2">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="md:col-span-6 relative min-h-[70vh]">
            <img
              src="https://images.unsplash.com/photo-1587049352851-8d4e89133924?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwxfHxob25leSUyMGphcnxlbnwwfHx8fDE3ODUzMTY3MzN8MA&ixlib=rb-4.1.0&q=85"
              alt="Honey jar with dipper"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#FDFBF7]/40" />
            <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 bg-[#FDFBF7]/95 px-6 py-5 max-w-[240px]">
              <p className="text-[10px] tracking-[0.32em] uppercase text-[#8A837A]">Tagline</p>
              <p className="font-serif text-2xl text-[#2D2D2D] mt-2">Hive to Home</p>
            </div>
            <span className="absolute top-10 right-10 text-[#E5A93B] hf-bee"><BeeIcon size={28} /></span>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <section aria-hidden="true" className="border-y border-[#E6E2D8] bg-[#FAF8F5] overflow-hidden">
        <div className="hf-marquee-track py-5 text-xs tracking-[0.4em] uppercase text-[#8A837A]">
          {[..."Raw · Unfiltered · Small-batch · Cold-pressed · Ethically harvested · Amber glass · Certified organic · ".repeat(4)].join("")}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-32">
        <div className="flex items-end justify-between mb-14">
          <div>
            <p className="text-xs tracking-[0.32em] uppercase text-[#8A837A]">The Collection</p>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl text-[#2D2D2D] tracking-tight">A quiet library of honey.</h2>
          </div>
          <Link to="/shop" data-testid="featured-view-all" className="hidden md:inline-flex items-center gap-2 text-xs tracking-[0.28em] uppercase text-[#4A3B32] hover:text-[#E5A93B] transition-colors">
            View all <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
          {featured.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      </section>

      {/* WHY */}
      <section className="bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-32 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-xs tracking-[0.32em] uppercase text-[#8A837A]">Why Honique</p>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl text-[#2D2D2D] leading-tight tracking-tight">
              A commitment to purity, worn on every jar.
            </h2>
            <p className="mt-6 text-[#4A3B32]/80 max-w-md leading-relaxed">
              We do less to our honey than most. No heat, no ultra-filtration, no adulteration. Just raw honey, jarred close to the source.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { icon: <Leaf size={20} />,      title: "Wild-forage", body: "Bees roam certified pesticide-free meadows." },
              { icon: <ShieldCheck size={20} />, title: "Third-party tested", body: "Every batch lab-verified for purity." },
              { icon: <HandHeart size={20} />, title: "Bee-first care",  body: "Colonies are inspected, never overworked." },
              { icon: <Sparkles size={20} />, title: "Cold-pressed",   body: "Never heated above 40°C. Enzymes intact." },
            ].map((f) => (
              <div key={f.title} className="p-8 border border-[#E6E2D8] bg-[#FDFBF7]">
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
        <div className="mt-16 grid md:grid-cols-5 gap-10 md:gap-6 relative">
          <div className="hidden md:block absolute top-8 left-[10%] right-[10%] hf-dashed" />
          {JOURNEY.map((step, i) => (
            <div key={step.label} className="relative">
              <div className="w-16 h-16 flex items-center justify-center bg-[#FDFBF7] border border-[#E6E2D8] hf-hex-clip mx-auto">
                <span className="font-serif text-2xl text-[#E5A93B]">{i + 1}</span>
              </div>
              <h3 className="mt-6 font-serif text-xl text-[#2D2D2D] text-center">{step.label}</h3>
              <p className="mt-2 text-sm text-[#8A837A] text-center leading-relaxed">{step.body}</p>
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
              We measure success in the health of our bees.
            </h2>
            <p className="mt-6 text-[#FDFBF7]/80 leading-relaxed max-w-md">
              For a decade, we have kept the same core colonies. We harvest only what the hive can afford to give. Everything else — the branding, the packaging, the shipping — follows this principle.
            </p>
            <Link to="/about" data-testid="commitment-link" className="mt-10 inline-flex items-center gap-3 text-xs tracking-[0.28em] uppercase text-[#E5A93B] border-b border-[#E5A93B] pb-1 self-start hover:text-[#FDFBF7] hover:border-[#FDFBF7] transition-colors">
              Read our story <ArrowRight size={14} />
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
