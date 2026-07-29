import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import api from "@/lib/api";
import ProductCard from "@/components/shared/ProductCard";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";

const CATEGORIES = ["all", "Raw", "Single Origin", "Reserve"];

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [params, setParams] = useSearchParams();
  const [q, setQ] = useState(params.get("q") || "");
  const category = params.get("category") || "all";
  const sort = params.get("sort") || "featured";

  useEffect(() => {
    setLoading(true);
    const s = params.get("sort") || "featured";
    const query = new URLSearchParams();
    if (params.get("q")) query.set("q", params.get("q"));
    if (params.get("category") && params.get("category") !== "all") query.set("category", params.get("category"));
    if (s) query.set("sort", s);
    api.get(`/products?${query.toString()}`)
      .then(({ data }) => setProducts(data))
      .finally(() => setLoading(false));
  }, [params]);

  const displayed = useMemo(() => products, [products]);

  const update = (key, value) => {
    const next = new URLSearchParams(params);
    if (!value || value === "all") next.delete(key); else next.set(key, value);
    setParams(next, { replace: true });
  };

  return (
    <div data-testid="shop-page" className="max-w-7xl mx-auto px-6 md:px-10 py-16">
      <header className="mb-14">
        <p className="text-xs tracking-[0.32em] uppercase text-[#8A837A]">Shop</p>
        <h1 className="mt-4 font-serif text-5xl md:text-6xl text-[#2D2D2D] tracking-tight">The Collection</h1>
        <p className="mt-4 max-w-lg text-[#8A837A] leading-relaxed">A small, considered library of single-origin and small-batch honeys.</p>
      </header>

      {/* Filters */}
      <div className="flex flex-col md:flex-row md:items-center gap-6 pb-8 border-b border-[#E6E2D8]">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8A837A]" size={16} />
          <Input
            data-testid="shop-search-input"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") update("q", q); }}
            placeholder="Search the collection…"
            className="pl-9 bg-transparent border-[#E6E2D8] focus-visible:ring-[#2A4B3C]"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              data-testid={`shop-cat-${c.toLowerCase().replace(/\s+/g, "-")}`}
              onClick={() => update("category", c)}
              className={`text-xs tracking-[0.24em] uppercase px-4 py-2 rounded-full border transition-colors ${
                category === c
                  ? "bg-[#4A3B32] text-[#FDFBF7] border-[#4A3B32]"
                  : "border-[#E6E2D8] text-[#4A3B32] hover:border-[#4A3B32]"
              }`}
            >
              {c === "all" ? "All" : c}
            </button>
          ))}
        </div>
        <div className="md:ml-auto">
          <Select value={sort} onValueChange={(v) => update("sort", v)}>
            <SelectTrigger data-testid="shop-sort-trigger" className="w-[190px] border-[#E6E2D8] bg-transparent focus:ring-[#2A4B3C]">
              <SelectValue placeholder="Sort" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="featured">Featured</SelectItem>
              <SelectItem value="price-asc">Price: Low to High</SelectItem>
              <SelectItem value="price-desc">Price: High to Low</SelectItem>
              <SelectItem value="newest">Newest</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Grid */}
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-[4/5] bg-[#FAF8F5]" />
                <div className="h-4 bg-[#FAF8F5] mt-4 w-1/2" />
                <div className="h-3 bg-[#FAF8F5] mt-2 w-1/3" />
              </div>
            ))
          : displayed.length === 0
            ? <p data-testid="shop-empty" className="col-span-full text-center py-16 text-[#8A837A]">Nothing matches — try a different filter.</p>
            : displayed.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)
        }
      </div>
    </div>
  );
}
