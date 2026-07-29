import { Link } from "react-router-dom";

export default function About() {
  return (
    <div data-testid="about-page">
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 md:px-10 py-20 md:py-28">
        <p className="text-xs tracking-[0.32em] uppercase text-[#8A837A]">Our Story</p>
        <h1 className="mt-6 font-serif text-5xl md:text-7xl text-[#2D2D2D] leading-[1.02] tracking-tight max-w-4xl">
          Made simply. Kept honestly.
        </h1>
        <p className="mt-8 max-w-2xl text-lg text-[#4A3B32]/80 leading-relaxed">
          Honique Farms exists for one reason — to share honey the way it was always meant to be. Nothing added. Nothing taken away. Just what the bees made, brought carefully from the hive to your home.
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
          <p className="text-xs tracking-[0.32em] uppercase text-[#8A837A]">What We Stand For</p>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl text-[#2D2D2D] leading-tight tracking-tight">Honey, and nothing else.</h2>
        </div>
        <div className="space-y-10">
          {[
            { title: "Pure Honey", body: "No shortcuts. No additives. Just honey, exactly as the bees intended it." },
            { title: "Natural Process", body: "We follow the rhythm of the hive. Nothing is rushed, nothing is forced." },
            { title: "Bee Care", body: "The wellbeing of our bees comes first — before yield, before scale, before everything." },
            { title: "Quality", body: "Every jar is held to a single standard: is this how we would want our own honey to be?" },
            { title: "Trust", body: "We only tell you what we can stand behind. If it is not true of every jar, we do not claim it." },
            { title: "Hive to Home", body: "From the moment honey leaves the hive to the moment it reaches your table, it is handled with care." },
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
            "Honey is a small thing. It deserves to be made with care."
          </blockquote>
          <p className="mt-8 text-xs tracking-[0.28em] uppercase text-[#FDFBF7]/70">— The Honique Farms team</p>
          <Link to="/shop" data-testid="about-shop-cta" className="mt-12 inline-flex items-center gap-3 rounded-full border border-[#E5A93B] text-[#E5A93B] px-8 py-4 text-xs tracking-[0.28em] uppercase hover:bg-[#E5A93B] hover:text-[#2A4B3C] transition-colors duration-500">
            Shop the collection
          </Link>
        </div>
      </section>
    </div>
  );
}
