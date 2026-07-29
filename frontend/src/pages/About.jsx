import { Link } from "react-router-dom";

export default function About() {
  return (
    <div data-testid="about-page">
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 md:px-10 py-20 md:py-28">
        <p className="text-xs tracking-[0.32em] uppercase text-[#8A837A]">Our Story</p>
        <h1 className="mt-6 font-serif text-5xl md:text-7xl text-[#2D2D2D] leading-[1.02] tracking-tight max-w-4xl">
          A single family apiary, tending forty-two hives.
        </h1>
        <p className="mt-8 max-w-2xl text-lg text-[#4A3B32]/80 leading-relaxed">
          Honique Farms began in 2014 with three colonies at the edge of a wildflower meadow. A decade later, we have grown slowly — never past what our bees, our land, and our hands can carry.
        </p>
      </section>

      {/* Story image full bleed */}
      <section className="relative">
        <img
          src="https://images.unsplash.com/photo-1653045649098-4fa866974b43?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTJ8MHwxfHNlYXJjaHwzfHx3aWxkZmxvd2VycyUyMG5hdHVyZSUyMGJlZXMlMjBwb2xsZW58ZW58MHx8fHwxNzg1MzE2NzEwfDA&ixlib=rb-4.1.0&q=85"
          alt="Wildflower field at golden hour"
          className="w-full h-[60vh] object-cover"
        />
      </section>

      {/* Values */}
      <section className="max-w-6xl mx-auto px-6 md:px-10 py-24 md:py-32 grid md:grid-cols-2 gap-16">
        <div>
          <p className="text-xs tracking-[0.32em] uppercase text-[#8A837A]">Our Values</p>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl text-[#2D2D2D] leading-tight tracking-tight">Bees before yield.</h2>
        </div>
        <div className="space-y-10">
          {[
            { title: "Sustainable beekeeping", body: "We keep native colonies and never truck them across regions. Each hive stays in one place, all four seasons." },
            { title: "Natural harvesting", body: "Honey is cold-extracted, gravity-strained, and jarred within days. Nothing is heated, adulterated, or ultra-filtered." },
            { title: "Quality standards", body: "Every batch is third-party lab tested for purity, pollen composition and residue. Certificates are available on request." },
            { title: "Care for bees", body: "We leave the hive enough honey to overwinter, and never treat with synthetic acaricides." },
            { title: "Farm values", body: "Small teams, fair wages, no middlemen. Every jar you receive was touched by no more than four hands." },
            { title: "Brand mission", body: "To make raw, honest honey feel like the everyday luxury it always was." },
          ].map((v) => (
            <div key={v.title} className="pb-8 border-b border-[#E6E2D8] last:border-0">
              <h3 className="font-serif text-2xl text-[#2D2D2D]">{v.title}</h3>
              <p className="mt-3 text-[#4A3B32]/80 leading-relaxed">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Quote */}
      <section className="bg-[#2A4B3C] text-[#FDFBF7]">
        <div className="max-w-4xl mx-auto px-6 md:px-10 py-24 md:py-32 text-center">
          <p className="text-xs tracking-[0.32em] uppercase text-[#E5A93B]">A promise</p>
          <blockquote className="mt-8 font-serif text-3xl md:text-5xl leading-tight tracking-tight">
            "We measure success not in jars sold, but in the health of our bees and the honesty of what's inside each jar."
          </blockquote>
          <p className="mt-8 text-xs tracking-[0.28em] uppercase text-[#FDFBF7]/70">— Elena Whitcombe, Founder</p>
          <Link to="/shop" data-testid="about-shop-cta" className="mt-12 inline-flex items-center gap-3 rounded-full border border-[#E5A93B] text-[#E5A93B] px-8 py-4 text-xs tracking-[0.28em] uppercase hover:bg-[#E5A93B] hover:text-[#2A4B3C] transition-colors">
            Shop the collection
          </Link>
        </div>
      </section>
    </div>
  );
}
