import { AnimatePresence, motion } from "framer-motion";
import { Heart, Minus, Plus, ShoppingBag, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { waLink } from "../config/site";
import { useFocusTrap } from "../hooks/useFocusTrap";
import { lockScroll } from "../lib/scroll";
import { formatINR, getCategory } from "../services/catalog";
import { useShop } from "../store/shop";
import { WhatsAppIcon } from "./icons";
import Img from "./Img";

export default function QuickView() {
  const { quickView: p, closeQuickView, addToCart, toggleWish, isWished, openPanel } = useShop();
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState(false);
  useFocusTrap(ref, !!p, closeQuickView);

  useEffect(() => {
    lockScroll(!!p);
    if (p) {
      setSize(p.sizes.length === 1 ? p.sizes[0] : null);
      setQty(1);
      setError(false);
    }
  }, [p]);

  const add = (thenOpenBag: boolean) => {
    if (!p) return;
    if (!size) {
      setError(true);
      return;
    }
    addToCart(p.id, size, qty);
    closeQuickView();
    if (thenOpenBag) window.setTimeout(() => openPanel("cart"), 250);
  };

  return (
    <AnimatePresence>
      {p && (
        <div className="fixed inset-0 z-[90] flex items-end justify-center md:items-center md:p-6">
          <motion.div className="absolute inset-0 bg-black/75 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeQuickView} />
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-labelledby="qv-title"
            className="relative grid max-h-[92svh] w-full max-w-5xl overflow-y-auto bg-coal md:grid-cols-2 md:overflow-hidden"
            data-lenis-prevent
            initial={{ y: 60, opacity: 0, rotateX: 6 }}
            animate={{ y: 0, opacity: 1, rotateX: 0 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformPerspective: 1200 }}
          >
            <button onClick={closeQuickView} className="icon-btn absolute right-3 top-3 z-10 bg-ink/70 backdrop-blur" aria-label="Close quick view">
              <X className="h-5 w-5" />
            </button>
            <div className="relative aspect-[4/5] overflow-hidden md:aspect-auto md:h-full md:min-h-[560px]">
              <motion.div className="absolute inset-0" initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}>
                <Img name={p.image} alt={p.alt} sizes="(min-width: 768px) 50vw, 100vw" className="block h-full w-full" imgClassName="h-full w-full object-cover" priority />
              </motion.div>
              <span className="label absolute left-4 top-4 bg-ink/75 px-2 py-1 text-[0.55rem] text-ivory/80">Demo item</span>
            </div>
            <div className="flex flex-col p-6 md:overflow-y-auto md:p-10" data-lenis-prevent>
              <p className="label text-gold">{getCategory(p.category)?.title}</p>
              <h2 id="qv-title" className="display-tight mt-3 text-3xl text-ivory md:text-4xl">
                {p.name}
              </h2>
              <p className="mt-3 text-xl text-ivory">
                {formatINR(p.price)} <span className="text-sm text-mute">· demo price</span>
              </p>
              <p className="mt-5 leading-relaxed text-mute">{p.description}</p>

              <fieldset className={`mt-8 ${error ? "shake" : ""}`}>
                <legend className="label mb-3 flex w-full justify-between text-ivory/80">
                  <span>Size</span>
                  <span className="text-[0.55rem] text-mute">Sample sizes — confirm in store</span>
                </legend>
                <div className="flex flex-wrap gap-2">
                  {p.sizes.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => {
                        setSize(s);
                        setError(false);
                      }}
                      aria-pressed={size === s}
                      className={`min-h-[44px] min-w-[52px] border px-3 text-sm font-semibold transition-colors duration-300 ${
                        size === s ? "border-gold bg-gold text-ink" : "border-white/15 text-ivory hover:border-ivory/60"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
                {error && (
                  <p className="mt-2 text-sm text-gold" role="alert">
                    Please select a size.
                  </p>
                )}
              </fieldset>

              <div className="mt-6 flex items-center gap-4">
                <span className="label text-ivory/80">Qty</span>
                <div className="flex items-center border border-white/15">
                  <button className="flex h-11 w-11 items-center justify-center hover:bg-white/5 disabled:opacity-30" onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1} aria-label="Decrease quantity">
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-10 text-center font-semibold" aria-live="polite">
                    {qty}
                  </span>
                  <button className="flex h-11 w-11 items-center justify-center hover:bg-white/5 disabled:opacity-30" onClick={() => setQty((q) => Math.min(10, q + 1))} disabled={qty >= 10} aria-label="Increase quantity">
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-[1fr_auto] gap-2">
                <button onClick={() => add(true)} className="btn-gold">
                  <ShoppingBag className="h-4 w-4" />
                  <span>Add to Bag</span>
                </button>
                <button
                  onClick={() => toggleWish(p.id)}
                  aria-pressed={isWished(p.id)}
                  className={`flex h-12 w-12 items-center justify-center border transition-colors ${isWished(p.id) ? "border-gold bg-gold text-ink" : "border-white/20 text-ivory hover:border-ivory"}`}
                  aria-label={isWished(p.id) ? "Remove from wishlist" : "Save to wishlist"}
                >
                  <Heart className="h-5 w-5" fill={isWished(p.id) ? "currentColor" : "none"} strokeWidth={1.6} />
                </button>
              </div>
              <a
                href={waLink(`Hello! I'm interested in the "${p.name}"${size ? ` (size ${size})` : ""} I saw on the Surprise demo website. Is something similar available in store?`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost mt-2"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Ask about this on WhatsApp</span>
              </a>
              <p className="mt-6 text-xs leading-relaxed text-mute/80">
                Concept demo: this is a sample product for illustration. Availability, price and sizes must be confirmed with the store. No online payment is
                taken on this website.
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
