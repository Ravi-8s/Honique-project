import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';

const CartContext = createContext(null);

const STORAGE_KEY = 'honique.cart.v1';

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch { return []; }
  });
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); } catch {}
  }, [items]);

  const addItem = (product, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((p) => p.id === product.id);
      if (existing) {
        return prev.map((p) => p.id === product.id ? { ...p, qty: p.qty + qty } : p);
      }
      return [...prev, { id: product.id, name: product.name, price: product.price, image: product.image, subtitle: product.subtitle, weight: product.weight, qty }];
    });
    toast('Added to cart', { description: `${product.name} · ${qty} jar${qty>1?'s':''}` });
    setIsOpen(true);
  };

  const removeItem = (id) => setItems((prev) => prev.filter((p) => p.id !== id));
  const setQty = (id, qty) => setItems((prev) => prev.map((p) => p.id === id ? { ...p, qty: Math.max(1, qty) } : p));
  const clear = () => setItems([]);

  const count = items.reduce((n, p) => n + p.qty, 0);
  const subtotal = items.reduce((n, p) => n + p.qty * p.price, 0);

  const value = useMemo(() => ({ items, addItem, removeItem, setQty, clear, isOpen, setIsOpen, count, subtotal }), [items, isOpen, count, subtotal]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be inside CartProvider');
  return ctx;
};
