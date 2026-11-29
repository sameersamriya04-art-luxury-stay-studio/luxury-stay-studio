import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState, type ReactNode } from "react";
import { getProduct, type CategoryId, type Product } from "../services/catalog";

/**
 * Demo shop state: bag, wishlist and UI panels.
 * Persists to localStorage only for convenience. No orders, payments or
 * personal data are collected. In production, the bag would sync with a
 * cart/order API and checkout would hand off to a payment gateway.
 */

export interface CartLine {
  key: string; // productId|size
  productId: string;
  size: string;
  qty: number;
}

type CartAction =
  | { type: "add"; productId: string; size: string; qty: number }
  | { type: "setQty"; key: string; qty: number }
  | { type: "remove"; key: string }
  | { type: "clear" };

function cartReducer(state: CartLine[], a: CartAction): CartLine[] {
  switch (a.type) {
    case "add": {
      const key = `${a.productId}|${a.size}`;
      const found = state.find((l) => l.key === key);
      if (found) return state.map((l) => (l.key === key ? { ...l, qty: Math.min(10, l.qty + a.qty) } : l));
      return [...state, { key, productId: a.productId, size: a.size, qty: a.qty }];
    }
    case "setQty":
      return a.qty <= 0 ? state.filter((l) => l.key !== a.key) : state.map((l) => (l.key === a.key ? { ...l, qty: Math.min(10, a.qty) } : l));
    case "remove":
      return state.filter((l) => l.key !== a.key);
    case "clear":
      return [];
  }
}

const load = <T,>(k: string, fallback: T): T => {
  try {
    const v = localStorage.getItem(k);
    return v ? (JSON.parse(v) as T) : fallback;
  } catch {
    return fallback;
  }
};
const save = (k: string, v: unknown) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {
    /* storage unavailable — state stays in memory */
  }
};

export type Panel = null | "cart" | "wishlist" | "search" | "menu";

interface Toast {
  id: number;
  text: string;
}

interface ShopCtx {
  cart: CartLine[];
  cartCount: number;
  subtotal: number;
  addToCart: (productId: string, size: string, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  removeLine: (key: string) => void;
  clearCart: () => void;
  wishlist: string[];
  toggleWish: (productId: string) => void;
  isWished: (productId: string) => boolean;
  panel: Panel;
  openPanel: (p: Panel) => void;
  closePanel: () => void;
  quickView: Product | null;
  openQuickView: (id: string) => void;
  closeQuickView: () => void;
  filter: CategoryId | "all";
  setFilter: (f: CategoryId | "all") => void;
  toasts: Toast[];
  notify: (text: string) => void;
}

const Ctx = createContext<ShopCtx | null>(null);

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, dispatch] = useReducer(cartReducer, undefined, () =>
    load<CartLine[]>("surprise-demo-bag", []).filter((l) => getProduct(l.productId)),
  );
  const [wishlist, setWishlist] = useState<string[]>(() => load<string[]>("surprise-demo-wishlist", []).filter((id) => getProduct(id)));
  const [panel, setPanel] = useState<Panel>(null);
  const [quickId, setQuickId] = useState<string | null>(null);
  const [filter, setFilter] = useState<CategoryId | "all">("all");
  const [toasts, setToasts] = useState<Toast[]>([]);
  const tid = useRef(0);

  useEffect(() => save("surprise-demo-bag", cart), [cart]);
  useEffect(() => save("surprise-demo-wishlist", wishlist), [wishlist]);

  const notify = useCallback((text: string) => {
    const id = ++tid.current;
    setToasts((t) => [...t.slice(-2), { id, text }]);
    window.setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2800);
  }, []);

  const addToCart = useCallback(
    (productId: string, size: string, qty = 1) => {
      dispatch({ type: "add", productId, size, qty });
      const p = getProduct(productId);
      notify(`${p?.name ?? "Item"} · ${size} added to your bag`);
    },
    [notify],
  );

  const toggleWish = useCallback(
    (productId: string) => {
      setWishlist((w) => {
        const has = w.includes(productId);
        const p = getProduct(productId);
        notify(has ? `Removed ${p?.name} from wishlist` : `Saved ${p?.name} to wishlist`);
        return has ? w.filter((x) => x !== productId) : [...w, productId];
      });
    },
    [notify],
  );

  const value = useMemo<ShopCtx>(() => {
    const cartCount = cart.reduce((n, l) => n + l.qty, 0);
    const subtotal = cart.reduce((n, l) => n + (getProduct(l.productId)?.price ?? 0) * l.qty, 0);
    return {
      cart,
      cartCount,
      subtotal,
      addToCart,
      setQty: (key, qty) => dispatch({ type: "setQty", key, qty }),
      removeLine: (key) => dispatch({ type: "remove", key }),
      clearCart: () => dispatch({ type: "clear" }),
      wishlist,
      toggleWish,
      isWished: (id) => wishlist.includes(id),
      panel,
      openPanel: (p) => setPanel(p),
      closePanel: () => setPanel(null),
      quickView: quickId ? getProduct(quickId) ?? null : null,
      openQuickView: (id) => setQuickId(id),
      closeQuickView: () => setQuickId(null),
      filter,
      setFilter,
      toasts,
      notify,
    };
  }, [cart, wishlist, panel, quickId, filter, toasts, addToCart, toggleWish, notify]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useShop = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useShop must be used inside ShopProvider");
  return c;
};
