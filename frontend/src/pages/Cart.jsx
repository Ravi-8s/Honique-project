import { useState } from "react";
import { Link } from "react-router-dom";
import { Minus, Plus, X, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";

export default function Cart() {
  const { items, updateQty, removeItem, subtotal, shipping, total } = useCart();
  const [coupon, setCoupon] = useState("");
  const [applied, setApplied] = useState(null);

  const applyCoupon = (e) => {
    e.preventDefault();
    const code = coupon.trim().toUpperCase();
    if (code === "HIVE10") {
      setApplied({ code, discount: subtotal * 0.1 });
      toast.success("Coupon HIVE10 applied — 10% off");
    } else {
      setApplied(null);
      toast.error("Coupon not recognised");
    }
  };

  const discount = applied ? applied.discount : 0;
  const finalTotal = Math.max(0, total - discount);

  return (
    <div data-testid="cart-page" className="max-w-6xl mx-auto px-6 md:px-10 py-16">
      <p className="text-xs tracking-[0.32em] uppercase text-[#8A837A]">Cart</p>
      <h1 className="mt-4 font-serif text-5xl md:text-6xl text-[#2D2D2D] tracking-tight">Your bag</h1>

      {items.length === 0 ? (
        <div data-testid="cart-empty" className="mt-16 p-16 border border-[#E6E2D8] text-center">
          <p className="font-serif text-2xl text-[#4A3B32]">Nothing here yet.</p>
          <p className="mt-3 text-[#8A837A]">Let's find you a jar.</p>
          <Link to="/shop" className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#4A3B32] px-8 py-3 text-xs tracking-[0.28em] uppercase text-[#4A3B32] hover:bg-[#4A3B32] hover:text-[#FDFBF7] transition-colors">
            Browse the collection <ArrowRight size={14} />
          </Link>
        </div>
      ) : (
        <div className="mt-12 grid lg:grid-cols-3 gap-14">
          <ul className="lg:col-span-2 divide-y divide-[#E6E2D8] border-t border-[#E6E2D8]">
            {items.map((it) => (
              <li key={it.id} data-testid={`cart-item-${it.slug}`} className="flex gap-6 py-6">
                <Link to={`/product/${it.slug}`} className="block w-24 h-28 bg-[#FAF8F5] overflow-hidden shrink-0">
                  <img src={it.image} alt={it.name} className="w-full h-full object-cover" />
                </Link>
                <div className="flex-1 flex flex-col">
                  <div className="flex justify-between gap-4">
                    <div>
                      <Link to={`/product/${it.slug}`}><h3 className="font-serif text-lg text-[#2D2D2D]">{it.name}</h3></Link>
                      <p className="text-xs tracking-[0.24em] uppercase text-[#8A837A] mt-1">{it.weight}</p>
                    </div>
                    <p className="font-serif text-lg text-[#4A3B32]">${(it.price * it.quantity).toFixed(2)}</p>
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-4">
                    <div className="inline-flex items-center border border-[#E6E2D8]">
                      <button type="button" data-testid={`cart-decrement-${it.slug}`} onClick={() => updateQty(it.id, it.quantity - 1)} className="p-2 text-[#4A3B32] hover:text-[#E5A93B] transition-colors">
                        <Minus size={14} />
                      </button>
                      <span className="w-8 text-center text-sm">{it.quantity}</span>
                      <button type="button" data-testid={`cart-increment-${it.slug}`} onClick={() => updateQty(it.id, it.quantity + 1)} className="p-2 text-[#4A3B32] hover:text-[#E5A93B] transition-colors">
                        <Plus size={14} />
                      </button>
                    </div>
                    <button
                      type="button"
                      data-testid={`cart-remove-${it.slug}`}
                      onClick={() => removeItem(it.id)}
                      className="text-xs tracking-[0.22em] uppercase text-[#8A837A] hover:text-[#4A3B32] transition-colors inline-flex items-center gap-1"
                    >
                      <X size={12} /> Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <aside className="lg:col-span-1">
            <div className="border border-[#E6E2D8] p-8 space-y-6 bg-[#FAF8F5]">
              <p className="text-xs tracking-[0.32em] uppercase text-[#8A837A]">Order Summary</p>
              <div className="space-y-3 text-sm text-[#4A3B32]">
                <div className="flex justify-between"><span>Subtotal</span><span data-testid="cart-subtotal">${subtotal.toFixed(2)}</span></div>
                <div className="flex justify-between"><span>Shipping</span><span>{shipping === 0 ? "Complimentary" : `$${shipping.toFixed(2)}`}</span></div>
                {applied && <div className="flex justify-between text-[#2A4B3C]"><span>Discount ({applied.code})</span><span>−${discount.toFixed(2)}</span></div>}
              </div>
              <form onSubmit={applyCoupon} className="space-y-2" data-testid="cart-coupon-form">
                <label className="text-xs tracking-[0.22em] uppercase text-[#8A837A]">Coupon</label>
                <div className="flex gap-2">
                  <Input
                    data-testid="cart-coupon-input"
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                    placeholder="HIVE10"
                    className="bg-white border-[#E6E2D8] focus-visible:ring-[#2A4B3C]"
                  />
                  <button type="submit" data-testid="cart-coupon-apply" className="px-4 text-xs tracking-[0.24em] uppercase border border-[#4A3B32] text-[#4A3B32] hover:bg-[#4A3B32] hover:text-[#FDFBF7] transition-colors">Apply</button>
                </div>
              </form>
              <div className="border-t border-[#E6E2D8] pt-4 flex justify-between font-serif text-lg text-[#2D2D2D]">
                <span>Total</span><span data-testid="cart-total">${finalTotal.toFixed(2)}</span>
              </div>
              <Link
                to="/checkout"
                data-testid="cart-checkout"
                className="hf-btn-primary rounded-full w-full py-4 text-xs tracking-[0.28em] uppercase inline-flex items-center justify-center gap-3"
              >
                Proceed to Checkout <ArrowRight size={14} />
              </Link>
              <p className="text-xs text-[#8A837A] leading-relaxed text-center">Complimentary shipping on orders over $60. Try coupon <span className="text-[#4A3B32]">HIVE10</span>.</p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
