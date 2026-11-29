import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { waLink } from "../config/site";
import { scrollToHash } from "../lib/scroll";
import { formatINR, getProduct } from "../services/catalog";
import { useShop } from "../store/shop";
import Drawer from "./Drawer";
import { WhatsAppIcon } from "./icons";
import Img from "./Img";

export default function CartDrawer() {
  const { panel, closePanel, cart, setQty, removeLine, subtotal, cartCount, clearCart } = useShop();
  const open = panel === "cart";

  const message = () => {
    const lines = cart
      .map((l) => {
        const p = getProduct(l.productId);
        return p ? `• ${p.name} — size ${l.size} × ${l.qty}` : "";
      })
      .filter(Boolean)
      .join("\n");
    return `Hello! I built this bag on the Surprise demo website and would like to check what's available in store:\n${lines}\n\nPlease share details.`;
  };

  const browse = () => {
    closePanel();
    window.setTimeout(() => scrollToHash("#new-arrivals"), 300);
  };

  return (
    <Drawer
      open={open}
      onClose={closePanel}
      title={`Your Bag (${cartCount})`}
      footer={
        cart.length > 0 && (
          <div>
            <div className="flex items-baseline justify-between">
              <span className="label text-ivory/80">Subtotal</span>
              <span className="text-xl font-semibold text-ivory">{formatINR(subtotal)}</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-mute">
              Demo prices for illustration. This demo bag does not take payment or place an order — send it to the store to check availability.
            </p>
            <a href={waLink(message())} target="_blank" rel="noopener noreferrer" className="btn-gold mt-5 w-full">
              <WhatsAppIcon className="h-4 w-4" />
              <span>Send Bag on WhatsApp</span>
            </a>
            <div className="mt-3 flex items-center justify-between">
              <button onClick={browse} className="label py-2 text-mute hover:text-ivory">
                Continue browsing
              </button>
              <button onClick={clearCart} className="label py-2 text-mute hover:text-gold">
                Clear bag
              </button>
            </div>
          </div>
        )
      }
    >
      {cart.length === 0 ? (
        <div className="flex h-full flex-col items-center justify-center py-16 text-center">
          <span className="flex h-20 w-20 items-center justify-center rounded-full border border-gold/30">
            <ShoppingBag className="h-8 w-8 text-gold" strokeWidth={1.3} />
          </span>
          <p className="display-tight mt-6 text-2xl text-ivory">Your bag is empty</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-mute">Explore the edit and add a few pieces you like — then send your bag to the store.</p>
          <button onClick={browse} className="btn-gold mt-8">
            <span>Explore Collection</span>
          </button>
        </div>
      ) : (
        <ul className="space-y-5">
          <AnimatePresence initial={false}>
            {cart.map((l) => {
              const p = getProduct(l.productId);
              if (!p) return null;
              return (
                <motion.li
                  key={l.key}
                  layout
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 60, height: 0, marginTop: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="flex gap-4"
                >
                  <Img name={p.image} alt="" sizes="96px" className="block h-28 w-[88px] shrink-0 overflow-hidden bg-ink" imgClassName="h-full w-full object-cover" />
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-ivory">{p.name}</p>
                        <p className="mt-1 text-xs text-mute">Size {l.size} · demo item</p>
                      </div>
                      <button onClick={() => removeLine(l.key)} className="-mr-2 -mt-2 flex h-10 w-10 shrink-0 items-center justify-center text-mute hover:text-gold" aria-label={`Remove ${p.name} size ${l.size}`}>
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="flex items-center border border-white/15">
                        <button className="flex h-9 w-9 items-center justify-center hover:bg-white/5" onClick={() => setQty(l.key, l.qty - 1)} aria-label={`Decrease quantity of ${p.name}`}>
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-8 text-center text-sm font-semibold" aria-label={`Quantity ${l.qty}`}>
                          {l.qty}
                        </span>
                        <button
                          className="flex h-9 w-9 items-center justify-center hover:bg-white/5 disabled:opacity-30"
                          onClick={() => setQty(l.key, l.qty + 1)}
                          disabled={l.qty >= 10}
                          aria-label={`Increase quantity of ${p.name}`}
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="font-semibold text-ivory">{formatINR(p.price * l.qty)}</span>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      )}
    </Drawer>
  );
}
