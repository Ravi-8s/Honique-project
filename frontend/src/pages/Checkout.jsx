import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import api, { formatApiError } from "@/lib/api";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";

const STEPS = ["Shipping", "Payment", "Review"];

export default function Checkout() {
  const nav = useNavigate();
  const { items, subtotal, shipping, total, clear } = useCart();
  const { user } = useAuth();
  const [step, setStep] = useState(0);
  const [busy, setBusy] = useState(false);
  const [address, setAddress] = useState({
    full_name: "", line1: "", line2: "", city: "", state: "", postal_code: "", country: "", phone: "",
  });
  const [pay, setPay] = useState({ card_name: "", card_number: "", card_expiry: "", card_cvv: "" });

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-24 text-center">
        <h1 className="font-serif text-4xl text-[#2D2D2D] tracking-tight">Your bag is empty</h1>
        <Link to="/shop" className="mt-8 inline-block text-xs tracking-[0.28em] uppercase border-b border-[#4A3B32] text-[#4A3B32]">Return to shop</Link>
      </div>
    );
  }

  const placeOrder = async () => {
    if (!user || user === false) {
      toast.error("Please sign in to place an order");
      nav("/login?next=/checkout");
      return;
    }
    setBusy(true);
    try {
      const payload = {
        items: items.map((i) => ({ product_id: i.id, quantity: i.quantity })),
        address,
      };
      const { data } = await api.post("/orders", payload);
      toast.success(`Order placed — ${data.order_number}`);
      clear();
      nav("/account");
    } catch (e) {
      toast.error(formatApiError(e));
    } finally {
      setBusy(false);
    }
  };

  const shippingValid = address.full_name && address.line1 && address.city && address.postal_code && address.country;

  return (
    <div data-testid="checkout-page" className="max-w-6xl mx-auto px-6 md:px-10 py-16">
      <p className="text-xs tracking-[0.32em] uppercase text-[#8A837A]">Checkout</p>
      <h1 className="mt-4 font-serif text-5xl md:text-6xl text-[#2D2D2D] tracking-tight">Complete your order</h1>

      {/* Progress */}
      <div className="mt-12 flex items-center gap-4">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center gap-4">
            <div data-testid={`checkout-step-${i}`} className={`w-8 h-8 flex items-center justify-center border rounded-full text-sm ${i <= step ? "bg-[#4A3B32] text-[#FDFBF7] border-[#4A3B32]" : "border-[#E6E2D8] text-[#8A837A]"}`}>
              {i + 1}
            </div>
            <span className={`text-xs tracking-[0.24em] uppercase ${i === step ? "text-[#4A3B32]" : "text-[#8A837A]"}`}>{s}</span>
            {i < STEPS.length - 1 && <div className="w-10 h-px bg-[#E6E2D8]" />}
          </div>
        ))}
      </div>

      <div className="mt-14 grid lg:grid-cols-3 gap-14">
        <div className="lg:col-span-2 space-y-8">
          {step === 0 && (
            <div className="space-y-6" data-testid="checkout-shipping-form">
              <h2 className="font-serif text-2xl text-[#2D2D2D]">Shipping address</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <Input data-testid="ship-full-name" placeholder="Full name" value={address.full_name} onChange={(e) => setAddress({ ...address, full_name: e.target.value })} className="rounded-none border-[#E6E2D8] focus-visible:ring-[#2A4B3C]" />
                <Input data-testid="ship-phone" placeholder="Phone (optional)" value={address.phone} onChange={(e) => setAddress({ ...address, phone: e.target.value })} className="rounded-none border-[#E6E2D8] focus-visible:ring-[#2A4B3C]" />
              </div>
              <Input data-testid="ship-line1" placeholder="Address line 1" value={address.line1} onChange={(e) => setAddress({ ...address, line1: e.target.value })} className="rounded-none border-[#E6E2D8] focus-visible:ring-[#2A4B3C]" />
              <Input data-testid="ship-line2" placeholder="Address line 2 (optional)" value={address.line2} onChange={(e) => setAddress({ ...address, line2: e.target.value })} className="rounded-none border-[#E6E2D8] focus-visible:ring-[#2A4B3C]" />
              <div className="grid sm:grid-cols-3 gap-4">
                <Input data-testid="ship-city" placeholder="City" value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} className="rounded-none border-[#E6E2D8] focus-visible:ring-[#2A4B3C]" />
                <Input data-testid="ship-state" placeholder="State / County" value={address.state} onChange={(e) => setAddress({ ...address, state: e.target.value })} className="rounded-none border-[#E6E2D8] focus-visible:ring-[#2A4B3C]" />
                <Input data-testid="ship-postal" placeholder="Postal code" value={address.postal_code} onChange={(e) => setAddress({ ...address, postal_code: e.target.value })} className="rounded-none border-[#E6E2D8] focus-visible:ring-[#2A4B3C]" />
              </div>
              <Input data-testid="ship-country" placeholder="Country" value={address.country} onChange={(e) => setAddress({ ...address, country: e.target.value })} className="rounded-none border-[#E6E2D8] focus-visible:ring-[#2A4B3C]" />
              <button
                type="button"
                disabled={!shippingValid}
                data-testid="checkout-next-payment"
                onClick={() => setStep(1)}
                className="hf-btn-primary rounded-full px-10 py-4 text-xs tracking-[0.28em] uppercase disabled:opacity-40"
              >
                Continue to payment
              </button>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-6" data-testid="checkout-payment-form">
              <h2 className="font-serif text-2xl text-[#2D2D2D]">Payment</h2>
              <p className="text-sm text-[#8A837A]">This is a preview checkout. No real card is charged.</p>
              <Input data-testid="pay-name" placeholder="Name on card" value={pay.card_name} onChange={(e) => setPay({ ...pay, card_name: e.target.value })} className="rounded-none border-[#E6E2D8] focus-visible:ring-[#2A4B3C]" />
              <Input data-testid="pay-number" placeholder="Card number" value={pay.card_number} onChange={(e) => setPay({ ...pay, card_number: e.target.value })} className="rounded-none border-[#E6E2D8] focus-visible:ring-[#2A4B3C]" />
              <div className="grid sm:grid-cols-2 gap-4">
                <Input data-testid="pay-expiry" placeholder="MM / YY" value={pay.card_expiry} onChange={(e) => setPay({ ...pay, card_expiry: e.target.value })} className="rounded-none border-[#E6E2D8] focus-visible:ring-[#2A4B3C]" />
                <Input data-testid="pay-cvv" placeholder="CVV" value={pay.card_cvv} onChange={(e) => setPay({ ...pay, card_cvv: e.target.value })} className="rounded-none border-[#E6E2D8] focus-visible:ring-[#2A4B3C]" />
              </div>
              <div className="flex items-center gap-4">
                <button type="button" data-testid="checkout-back-shipping" onClick={() => setStep(0)} className="text-xs tracking-[0.28em] uppercase text-[#8A837A] hover:text-[#4A3B32] transition-colors">← Back</button>
                <button
                  type="button"
                  data-testid="checkout-next-review"
                  onClick={() => setStep(2)}
                  className="hf-btn-primary rounded-full px-10 py-4 text-xs tracking-[0.28em] uppercase"
                >
                  Review order
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6" data-testid="checkout-review">
              <h2 className="font-serif text-2xl text-[#2D2D2D]">Review & place order</h2>
              <div className="border border-[#E6E2D8] p-6">
                <p className="text-xs tracking-[0.28em] uppercase text-[#8A837A]">Shipping to</p>
                <p className="mt-3 text-sm text-[#4A3B32]">{address.full_name}</p>
                <p className="text-sm text-[#4A3B32]">{address.line1}{address.line2 ? `, ${address.line2}` : ""}</p>
                <p className="text-sm text-[#4A3B32]">{address.city}, {address.state} {address.postal_code}</p>
                <p className="text-sm text-[#4A3B32]">{address.country}</p>
              </div>
              <div className="flex items-center gap-4">
                <button type="button" onClick={() => setStep(1)} className="text-xs tracking-[0.28em] uppercase text-[#8A837A] hover:text-[#4A3B32] transition-colors">← Back</button>
                <button
                  type="button"
                  data-testid="checkout-place-order"
                  disabled={busy}
                  onClick={placeOrder}
                  className="hf-btn-primary rounded-full px-10 py-4 text-xs tracking-[0.28em] uppercase disabled:opacity-50"
                >
                  {busy ? "Placing…" : "Place order"}
                </button>
              </div>
            </div>
          )}
        </div>

        <aside className="lg:col-span-1">
          <div className="border border-[#E6E2D8] p-8 space-y-6 bg-[#FAF8F5]">
            <p className="text-xs tracking-[0.32em] uppercase text-[#8A837A]">Order Summary</p>
            <ul className="space-y-3 text-sm">
              {items.map((it) => (
                <li key={it.id} className="flex justify-between gap-4">
                  <span className="text-[#4A3B32]">{it.name} × {it.quantity}</span>
                  <span className="text-[#4A3B32]">${(it.price * it.quantity).toFixed(2)}</span>
                </li>
              ))}
            </ul>
            <div className="border-t border-[#E6E2D8] pt-4 space-y-2 text-sm">
              <div className="flex justify-between text-[#4A3B32]"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
              <div className="flex justify-between text-[#4A3B32]"><span>Shipping</span><span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span></div>
              <div className="flex justify-between font-serif text-lg text-[#2D2D2D] pt-3 border-t border-[#E6E2D8] mt-3">
                <span>Total</span><span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
