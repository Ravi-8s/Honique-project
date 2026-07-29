import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { X, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';
import { HOME } from '@/constants/testIds';
import { useCart } from '@/context/CartContext';
import { toast } from 'sonner';

export const CartDrawer = () => {
  const { items, isOpen, setIsOpen, inc, dec, remove, subtotal } = useCart();

  const checkout = () => {
    toast('Checkout is not yet available — cart saved.', {
      description: 'Full checkout arrives soon. Your selection is preserved.',
    });
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent
        side="right"
        data-testid={HOME.cartDrawer}
        className="bg-[#FAEDE3] border-l border-black/10 w-full sm:max-w-md p-0 overflow-hidden"
      >
        <SheetHeader className="px-8 py-7 border-b border-black/10 flex flex-row items-center justify-between">
          <SheetTitle className="font-serif-editorial text-[24px] tracking-tight text-[#1A1A1A]">
            Your selection
          </SheetTitle>
          <SheetDescription className="sr-only">
            Review the honey you&apos;ve added, adjust quantities and proceed to checkout.
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-8 py-6" style={{ maxHeight: 'calc(100vh - 260px)' }}>
          {items.length === 0 ? (
            <div className="py-16 text-center">
              <div className="font-serif-editorial italic text-[#C5A059] text-[26px]">
                Nothing yet.
              </div>
              <p className="mt-3 text-[14px] text-[#4A4A4A]">A quiet space, awaiting honey.</p>
            </div>
          ) : (
            <ul className="space-y-6">
              {items.map((it) => (
                <li
                  key={it.product_id}
                  data-testid={HOME.cartItem}
                  className="flex gap-4 pb-6 border-b border-black/10 last:border-b-0"
                >
                  <div className="w-20 h-24 bg-[#EFE6D5] overflow-hidden flex-shrink-0">
                    {it.image && (
                      <img src={it.image} alt={it.name} className="w-full h-full object-cover" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-serif-editorial text-[18px] text-[#1A1A1A] leading-tight truncate">
                      {it.name}
                    </div>
                    <div className="text-[11px] tracking-[0.22em] text-[#4A4A4A] mt-1">
                      {it.weight}
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center gap-3 border border-black/15 rounded-full px-2 py-1">
                        <button
                          onClick={() => dec(it.product_id)}
                          data-testid={`${HOME.cartDecrement}-${it.product_id}`}
                          aria-label="Decrease"
                          className="w-6 h-6 rounded-full flex items-center justify-center text-[#1A1A1A] hover:bg-[#1A1A1A]/5"
                        >
                          <Minus className="w-3 h-3" strokeWidth={1.6} />
                        </button>
                        <span className="text-[13px] w-4 text-center">{it.quantity}</span>
                        <button
                          onClick={() => inc(it.product_id)}
                          data-testid={`${HOME.cartIncrement}-${it.product_id}`}
                          aria-label="Increase"
                          className="w-6 h-6 rounded-full flex items-center justify-center text-[#1A1A1A] hover:bg-[#1A1A1A]/5"
                        >
                          <Plus className="w-3 h-3" strokeWidth={1.6} />
                        </button>
                      </div>
                      <div className="font-serif-editorial text-[18px] text-[#1A1A1A]">
                        ${(it.price * it.quantity).toFixed(2)}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => remove(it.product_id)}
                    data-testid={`${HOME.cartRemove}-${it.product_id}`}
                    aria-label="Remove"
                    className="text-[#4A4A4A] hover:text-[#1A1A1A] transition-colors self-start"
                  >
                    <Trash2 className="w-4 h-4" strokeWidth={1.3} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-black/10 px-8 py-6 bg-[#FAEDE3]">
          <div className="flex items-baseline justify-between">
            <span className="text-[11px] tracking-[0.24em] uppercase text-[#4A4A4A]">Subtotal</span>
            <span
              data-testid={HOME.cartSubtotal}
              className="font-serif-editorial text-[26px] text-[#1A1A1A]"
            >
              ${subtotal.toFixed(2)}
            </span>
          </div>
          <button
            onClick={checkout}
            disabled={items.length === 0}
            data-testid={HOME.cartCheckout}
            className="btn-lift mt-5 w-full inline-flex items-center justify-between rounded-full bg-[#1A1A1A] text-[#F5EDDF] pl-6 pr-2 py-2 text-[12px] tracking-[0.22em] uppercase font-medium disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <span>Continue to checkout</span>
            <span className="w-10 h-10 rounded-full bg-[#F5EDDF] text-[#1A1A1A] flex items-center justify-center">
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </span>
          </button>
          <p className="mt-4 text-center text-[10px] tracking-[0.22em] uppercase text-[#4A4A4A]">
            Free thoughtful shipping · Kept honest
          </p>
        </div>
      </SheetContent>
    </Sheet>
  );
};
