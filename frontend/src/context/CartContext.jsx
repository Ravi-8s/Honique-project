import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { api, getSessionId } from '@/lib/api';

const CartContext = createContext(null);

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const sessionId = getSessionId();

  // Load cart on mount
  useEffect(() => {
    let mounted = true;
    api.get(`/cart/${sessionId}`)
      .then((r) => { if (mounted && Array.isArray(r.data.items)) setItems(r.data.items); })
      .catch(() => {});
    return () => { mounted = false; };
  }, [sessionId]);

  // Persist cart on change (debounced)
  useEffect(() => {
    const t = setTimeout(() => {
      api.post('/cart', { session_id: sessionId, items }).catch(() => {});
    }, 400);
    return () => clearTimeout(t);
  }, [items, sessionId]);

  const addItem = useCallback((product) => {
    setItems((prev) => {
      const existing = prev.find((p) => p.product_id === product.id);
      if (existing) {
        return prev.map((p) =>
          p.product_id === product.id ? { ...p, quantity: p.quantity + 1 } : p
        );
      }
      return [
        ...prev,
        {
          product_id: product.id,
          name: product.name,
          weight: product.weight,
          price: product.price,
          image: product.image,
          quantity: 1,
        },
      ];
    });
    setIsOpen(true);
  }, []);

  const inc = useCallback((productId) => {
    setItems((prev) => prev.map((p) =>
      p.product_id === productId ? { ...p, quantity: p.quantity + 1 } : p
    ));
  }, []);

  const dec = useCallback((productId) => {
    setItems((prev) => prev
      .map((p) => p.product_id === productId ? { ...p, quantity: p.quantity - 1 } : p)
      .filter((p) => p.quantity > 0)
    );
  }, []);

  const remove = useCallback((productId) => {
    setItems((prev) => prev.filter((p) => p.product_id !== productId));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const count = items.reduce((n, p) => n + p.quantity, 0);
  const subtotal = items.reduce((s, p) => s + p.price * p.quantity, 0);

  return (
    <CartContext.Provider value={{
      items, count, subtotal, isOpen, setIsOpen,
      addItem, inc, dec, remove, clear,
    }}>
      {children}
    </CartContext.Provider>
  );
};
