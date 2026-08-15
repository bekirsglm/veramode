"use client";

import Image from "next/image";
import Link from "next/link";
import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type CartItem = {
  id: string;
  name: string;
  image: string;
  size: string;
  color: string;
  quantity: number;
  price: number;
};

type CartContextValue = {
  items: CartItem[];
  count: number;
  total: number;
  isOpen: boolean;
  addItem: (item: CartItem) => void;
  updateQuantity: (id: string, size: string, quantity: number) => void;
  removeItem: (id: string, size: string) => void;
  openCart: () => void;
  closeCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "vera-mode-cart";

function persistCart(items: CartItem[]) {
  const payload = JSON.stringify(items);
  window.localStorage.setItem(STORAGE_KEY, payload);
  document.cookie = `vera_mode_cart=${encodeURIComponent(payload)}; path=/; max-age=86400; samesite=lax`;
}

function money(value: number) {
  return new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY", minimumFractionDigits: 2 }).format(value);
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const cookieValue = document.cookie.split("; ").find((value) => value.startsWith("vera_mode_cart="))?.split("=")[1];
      const stored = window.localStorage.getItem(STORAGE_KEY) || (cookieValue ? decodeURIComponent(cookieValue) : null);
      if (stored) setItems(JSON.parse(stored) as CartItem[]);
    } catch { /* Demo state can safely start empty. */ }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) persistCart(items);
  }, [items, ready]);

  const value = useMemo<CartContextValue>(() => ({
    items,
    count: items.reduce((sum, item) => sum + item.quantity, 0),
    total: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    isOpen,
    addItem: (incoming) => {
      setItems((current) => {
        const match = current.find((item) => item.id === incoming.id && item.size === incoming.size);
        const next = match
          ? current.map((item) => item === match ? { ...item, quantity: item.quantity + incoming.quantity } : item)
          : [...current, incoming];
        persistCart(next);
        return next;
      });
      setIsOpen(true);
    },
    updateQuantity: (id, size, quantity) => setItems((current) => {
      const next = current.map((item) => item.id === id && item.size === size ? { ...item, quantity: Math.max(1, quantity) } : item);
      persistCart(next);
      return next;
    }),
    removeItem: (id, size) => setItems((current) => {
      const next = current.filter((item) => !(item.id === id && item.size === size));
      persistCart(next);
      return next;
    }),
    openCart: () => setIsOpen(true),
    closeCart: () => setIsOpen(false),
  }), [items, isOpen]);

  return <CartContext.Provider value={value}>
    {children}
    {isOpen && <>
      <button className="cart-overlay" onClick={() => setIsOpen(false)} aria-label="Mini sepeti kapat"/>
      <aside className="mini-cart" aria-label="Mini sepet" aria-modal="true" role="dialog">
        <div className="mini-cart-head"><div><small>ALIŞVERİŞİNİZ</small><h2>Sepetim <span>({value.count})</span></h2></div><button onClick={() => setIsOpen(false)} aria-label="Kapat">×</button></div>
        {items.length === 0 ? <div className="empty-mini"><span>▢</span><p>Sepetiniz henüz boş.</p><Link href="/category/elbise" onClick={() => setIsOpen(false)}>ALIŞVERİŞE BAŞLA</Link></div> : <>
          <div className="mini-cart-lines">{items.map((item) => <div className="mini-cart-item" key={`${item.id}-${item.size}`}>
            <div className="mini-cart-image"><Image src={item.image} alt={item.name} fill sizes="90px"/></div>
            <div className="mini-cart-copy"><b>{item.name}</b><span>Renk: {item.color}</span><span>Beden: {item.size}</span><div className="mini-qty"><button onClick={() => value.updateQuantity(item.id,item.size,item.quantity-1)} aria-label="Adedi azalt">−</button><span>{item.quantity}</span><button onClick={() => value.updateQuantity(item.id,item.size,item.quantity+1)} aria-label="Adedi artır">+</button><strong>{money(item.price * item.quantity)}</strong></div><button className="remove-line" onClick={() => value.removeItem(item.id,item.size)}>KALDIR</button></div>
          </div>)}</div>
          <div className="mini-cart-promo"><span>Ücretsiz kargo limitine ulaştınız</span><div><i/></div></div>
          <div className="mini-cart-summary"><div><span>ARA TOPLAM</span><b>{money(value.total)}</b></div><small>Kargo ve indirimler sonraki adımda hesaplanır.</small><Link className="view-cart" href="/cart" onClick={() => setIsOpen(false)}>SEPETE GİT</Link><button className="checkout-demo">ÖDEMEYE GEÇ</button><p>♙ 256-bit SSL ile güvenli ödeme</p></div>
        </>}
      </aside>
    </>}
  </CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}
