import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Minus, Plus, ChevronRight, Heart } from "lucide-react";
import api, { formatApiError } from "@/lib/api";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import ProductCard from "@/components/shared/ProductCard";

export default function ProductDetail() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [active, setActive] = useState(0);
  const [qty, setQty] = useState(1);
  const { addItem } = useCart();
  const { user } = useAuth();

  useEffect(() => {
    let cancelled = false;
    api.get(`/products/${slug}`).then(({ data }) => {
      if (cancelled) return;
      setProduct(data);
      setActive(0);
      setQty(1);
    });
    api.get(`/products`).then(({ data }) => {
      if (cancelled) return;
      setRelated(data.filter((p) => p.slug !== slug).slice(0, 3));
    });
    return () => { cancelled = true; };
  }, [slug]);

  const addToWishlist = async () => {
    if (!user || user === false) {
      toast.error("Please sign in to save products");
      return;
    }
    try {
      await api.post("/wishlist", { product_id: product.id });
      toast.success("Saved to wishlist");
    } catch (e) { toast.error(formatApiError(e)); }
  };

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-24">
        <div className="animate-pulse grid md:grid-cols-2 gap-14">
          <div className="aspect-square bg-[#FAF8F5]" />
          <div className="space-y-4">
            <div className="h-8 bg-[#FAF8F5] w-3/4" />
            <div className="h-4 bg-[#FAF8F5] w-1/3" />
            <div className="h-24 bg-[#FAF8F5]" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div data-testid="product-page" className="max-w-7xl mx-auto px-6 md:px-10 py-10 md:py-16">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs tracking-[0.22em] uppercase text-[#8A837A] flex items-center gap-2 mb-10">
        <Link to="/" className="hover:text-[#4A3B32] transition-colors">Home</Link>
        <ChevronRight size={12} />
        <Link to="/shop" className="hover:text-[#4A3B32] transition-colors">Shop</Link>
        <ChevronRight size={12} />
        <span className="text-[#4A3B32]">{product.name}</span>
      </nav>

      <div className="grid md:grid-cols-12 gap-10 md:gap-16">
        {/* Gallery */}
        <div className="md:col-span-7 grid grid-cols-5 gap-4">
          <div className="col-span-1 flex md:flex-col gap-3 order-2 md:order-1">
            {(product.gallery || [product.image]).map((src, i) => (
              <button
                key={i}
                type="button"
                data-testid={`gallery-thumb-${i}`}
                onClick={() => setActive(i)}
                className={`aspect-square overflow-hidden border ${active === i ? "border-[#4A3B32]" : "border-transparent"} transition-colors`}
              >
                <img src={src} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
          <div className="col-span-4 order-1 md:order-2 relative bg-[#FAF8F5]">
            <img
              src={(product.gallery || [product.image])[active]}
              alt={product.name}
              className="w-full aspect-square object-cover"
            />
          </div>
        </div>

        {/* Sticky purchase panel */}
        <aside className="md:col-span-5">
          <div className="md:sticky md:top-32">
            <p className="text-xs tracking-[0.32em] uppercase text-[#8A837A]">{product.category}</p>
            <h1 className="mt-3 font-serif text-4xl md:text-5xl text-[#2D2D2D] tracking-tight">{product.name}</h1>
            <p className="mt-3 text-[#8A837A]">{product.tagline} · {product.weight}</p>
            <p className="mt-6 font-serif text-3xl text-[#4A3B32]">${product.price.toFixed(2)}</p>

            <p className="mt-8 text-[#4A3B32]/80 leading-relaxed">{product.description}</p>

            {/* Qty */}
            <div className="mt-10 flex items-center gap-6">
              <div className="inline-flex items-center border border-[#4A3B32]">
                <button type="button" data-testid="qty-decrement" onClick={() => setQty((q) => Math.max(1, q - 1))} className="p-3 text-[#4A3B32] hover:text-[#E5A93B] transition-colors">
                  <Minus size={14} />
                </button>
                <span data-testid="qty-value" className="w-10 text-center text-sm">{qty}</span>
                <button type="button" data-testid="qty-increment" onClick={() => setQty((q) => q + 1)} className="p-3 text-[#4A3B32] hover:text-[#E5A93B] transition-colors">
                  <Plus size={14} />
                </button>
              </div>
              <button
                type="button"
                data-testid="pdp-add-to-cart"
                onClick={() => {
                  addItem(product, qty);
                  toast.success(`${product.name} added to cart`);
                }}
                className="hf-btn-primary flex-1 py-4 text-xs tracking-[0.28em] uppercase rounded-full"
              >
                Add to Cart
              </button>
              <button
                type="button"
                data-testid="pdp-wishlist"
                onClick={addToWishlist}
                className="p-3 border border-[#E6E2D8] text-[#4A3B32] hover:text-[#E5A93B] hover:border-[#E5A93B] transition-colors rounded-full"
                aria-label="Save to wishlist"
              >
                <Heart size={16} />
              </button>
            </div>

            <p className="mt-4 text-xs text-[#8A837A]">Complimentary shipping on orders over $60 · Third-party lab tested</p>

            {/* Details */}
            <Tabs defaultValue="benefits" className="mt-12">
              <TabsList className="bg-transparent border-b border-[#E6E2D8] w-full justify-start gap-8 rounded-none">
                <TabsTrigger value="benefits" data-testid="tab-benefits" className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-[#4A3B32] data-[state=active]:shadow-none pb-3 text-xs tracking-[0.24em] uppercase">Benefits</TabsTrigger>
                <TabsTrigger value="ingredients" data-testid="tab-ingredients" className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-[#4A3B32] data-[state=active]:shadow-none pb-3 text-xs tracking-[0.24em] uppercase">Ingredients</TabsTrigger>
                <TabsTrigger value="nutrition" data-testid="tab-nutrition" className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-[#4A3B32] data-[state=active]:shadow-none pb-3 text-xs tracking-[0.24em] uppercase">Nutrition</TabsTrigger>
                <TabsTrigger value="usage" data-testid="tab-usage" className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-[#4A3B32] data-[state=active]:shadow-none pb-3 text-xs tracking-[0.24em] uppercase">Usage</TabsTrigger>
              </TabsList>
              <TabsContent value="benefits" className="pt-6 text-[#4A3B32]/85 leading-relaxed">
                <ul className="space-y-2 text-sm">
                  {(product.benefits || []).map((b) => (
                    <li key={b} className="flex gap-3"><span className="text-[#E5A93B]">◆</span>{b}</li>
                  ))}
                </ul>
              </TabsContent>
              <TabsContent value="ingredients" className="pt-6 text-sm text-[#4A3B32]/85 leading-relaxed">
                {(product.ingredients || []).join(", ")}
              </TabsContent>
              <TabsContent value="nutrition" className="pt-6 text-sm text-[#4A3B32]/85">
                <table className="w-full">
                  <tbody>
                    {Object.entries(product.nutrition || {}).map(([k, v]) => (
                      <tr key={k} className="border-b border-[#E6E2D8]">
                        <td className="py-2 text-[#8A837A] capitalize">{k}</td>
                        <td className="py-2 text-right">{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </TabsContent>
              <TabsContent value="usage" className="pt-6 text-sm text-[#4A3B32]/85 leading-relaxed">
                {product.usage}
              </TabsContent>
            </Tabs>
          </div>
        </aside>
      </div>

      {/* Reviews (static) */}
      <section className="mt-24">
        <h2 className="font-serif text-3xl text-[#2D2D2D] tracking-tight">Guest impressions</h2>
        <div className="mt-8 grid md:grid-cols-3 gap-8">
          {[
            { name: "Elise M.", quote: "A truly beautiful honey. Amber, aromatic and worth every sip." },
            { name: "Rafael G.", quote: "This is the honey I keep on the shelf and quietly hoard for myself." },
            { name: "Yuki T.", quote: "The jar alone is a small ritual. The honey is exceptional." },
          ].map((r) => (
            <figure key={r.name} className="p-8 border border-[#E6E2D8]">
              <blockquote className="font-serif text-lg text-[#2D2D2D] leading-relaxed">"{r.quote}"</blockquote>
              <figcaption className="mt-6 text-xs tracking-[0.28em] uppercase text-[#8A837A]">{r.name}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Related */}
      <section className="mt-24">
        <h2 className="font-serif text-3xl text-[#2D2D2D] tracking-tight">You may also enjoy</h2>
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      </section>
    </div>
  );
}
