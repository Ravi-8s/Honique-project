import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { X, Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartDrawer = () => {
  const { isOpen, setIsOpen, items, setQty, removeItem, subtotal, clear } = useCart();
  const navigate = useNavigate();

  const close = () => setIsOpen(false);
  const goCheckout = () => { close(); navigate('/checkout'); };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[70] bg-ink/25 backdrop-blur-sm"
            onClick={close}
            data-testid="cart-backdrop"
          />
          <motion.aside
            key="cart-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.5, ease: [0.22, 0.8, 0.2, 1] }}
            className="fixed top-0 right-0 z-[80] h-[100dvh] w-full sm:w-[440px] bg-cream/95 backdrop-blur-2xl border-l border-black/5 flex flex-col"
            data-testid="cart-drawer"
            aria-label="Shopping cart"
          >
            <div className="flex items-center justify-between px-7 py-6 border-b border-black/5">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-ink-soft">Your</p>
                <h3 className="font-serif italic text-3xl leading-none">Selection</h3>
              </div>
              <button
                onClick={close}
                data-testid="cart-close-btn"
                aria-label="Close cart"
                className="h-10 w-10 rounded-full border border-ink/15 hover:border-ink flex items-center justify-center transition-colors duration-300"
              >
                <X size={16} strokeWidth={1.5}/>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-7 py-6">
              {items.length === 0 ? (
                <div className="text-center pt-16" data-testid="cart-empty-state">
                  <p className="font-serif italic text-4xl mb-3">A quiet basket.</p>
                  <p className="text-ink-soft text-sm mb-8">Nothing here yet. Find something to slow the morning down.</p>
                  <Link
                    to="/shop"
                    onClick={close}
                    className="inline-block px-6 py-3 rounded-full bg-ink text-cream text-[11px] uppercase tracking-[0.24em] hover:bg-amber transition-colors duration-300"
                    data-testid="cart-empty-shop-cta"
                  >Explore the shop</Link>
                </div>
              ) : (
                <ul className="flex flex-col gap-6">
                  {items.map((it) => (
                    <li key={it.id} className="flex gap-4" data-testid={`cart-item-${it.id}`}>
                      <div className="w-20 h-24 overflow-hidden rounded-2xl bg-parchment shrink-0">
                        <img src={it.image} alt={it.name} className="w-full h-full object-cover" loading="lazy"/>
                      </div>
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <p className="font-serif text-lg leading-tight">{it.name}</p>
                          <p className="text-[11px] uppercase tracking-[0.22em] text-ink-soft mt-0.5">{it.weight}</p>
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-1 border border-ink/15 rounded-full">
                            <button data-testid={`cart-qty-dec-${it.id}`} className="w-8 h-8 flex items-center justify-center hover:text-amber transition-colors" onClick={() => setQty(it.id, it.qty - 1)} aria-label="Decrease quantity"><Minus size={13} strokeWidth={1.5}/></button>
                            <span className="text-sm w-6 text-center tabular-nums">{it.qty}</span>
                            <button data-testid={`cart-qty-inc-${it.id}`} className="w-8 h-8 flex items-center justify-center hover:text-amber transition-colors" onClick={() => setQty(it.id, it.qty + 1)} aria-label="Increase quantity"><Plus size={13} strokeWidth={1.5}/></button>
                          </div>
                          <p className="font-serif text-lg tabular-nums">${(it.price * it.qty).toFixed(0)}</p>
                        </div>
                      </div>
                      <button data-testid={`cart-remove-${it.id}`} onClick={() => removeItem(it.id)} className="text-ink-soft hover:text-ink transition-colors self-start" aria-label="Remove item">
                        <Trash2 size={15} strokeWidth={1.5}/>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-black/5 px-7 py-6 space-y-4" data-testid="cart-summary">
                <div className="flex items-baseline justify-between">
                  <span className="text-[11px] uppercase tracking-[0.24em] text-ink-soft">Subtotal</span>
                  <span className="font-serif text-3xl tabular-nums" data-testid="cart-subtotal">${subtotal.toFixed(0)}</span>
                </div>
                <p className="text-[11px] text-ink-soft leading-relaxed">Complimentary shipping over $60. Taxes calculated at checkout.</p>
                <button
                  data-testid="cart-checkout-btn"
                  onClick={goCheckout}
                  className="w-full h-12 rounded-full bg-ink text-cream text-[11px] uppercase tracking-[0.28em] hover:bg-amber transition-colors duration-300"
                >Proceed to checkout</button>
                <button data-testid="cart-clear-btn" onClick={clear} className="w-full text-[11px] uppercase tracking-[0.22em] text-ink-soft hover:text-ink transition-colors">Clear basket</button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
