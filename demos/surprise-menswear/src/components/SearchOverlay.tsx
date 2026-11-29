import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useFocusTrap } from "../hooks/useFocusTrap";
import { lockScroll, scrollToHash } from "../lib/scroll";
import { formatINR, getCategories, getCategory, searchCatalog, type CategoryId } from "../services/catalog";
import { useShop } from "../store/shop";
import Img from "./Img";

export default function SearchOverlay() {
  const { panel, closePanel, openPanel, openQuickView, setFilter } = useShop();
  const open = panel === "search";
  const ref = useRef<HTMLDivElement>(null);
  const [q, setQ] = useState("");
  useFocusTrap(ref, open, closePanel);

  useEffect(() => {
    lockScroll(open);
    if (!open) setQ("");
  }, [open]);

  // "/" opens search from anywhere (unless typing in a field)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key === "/" && !/input|textarea|select/i.test(t.tagName)) {
        e.preventDefault();
        openPanel("search");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openPanel]);

  const res = useMemo(() => searchCatalog(q), [q]);
  const goCategory = (id: CategoryId) => {
    setFilter(id);
    closePanel();
    lockScroll(false);
    window.setTimeout(() => scrollToHash("#new-arrivals"), 300);
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[85]">
          <motion.div className="absolute inset-0 bg-black/70 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closePanel} />
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-label="Search the demo catalogue"
            className="relative max-h-[100svh] overflow-y-auto border-b border-white/10 bg-coal"
            data-lenis-prevent
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="container-lux py-6 md:py-10">
              <div className="flex items-center justify-between">
                <p className="label text-gold">Search · Demo catalogue</p>
                <button className="icon-btn" onClick={closePanel} aria-label="Close search">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <label className="mt-4 flex items-center gap-4 border-b border-ivory/25 pb-4 focus-within:border-gold">
                <Search className="h-6 w-6 shrink-0 text-gold" strokeWidth={1.5} />
                <span className="sr-only">Search products and categories</span>
                <input
                  data-autofocus
                  type="search"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Shirts, tees, blazer, belt…"
                  className="display-tight w-full bg-transparent [&::-webkit-search-cancel-button]:hidden text-2xl text-ivory placeholder:text-ivory/25 focus:outline-none md:text-5xl"
                  autoComplete="off"
                  enterKeyHint="search"
                />
              </label>

              {!q && (
                <div className="mt-6">
                  <p className="label mb-3 text-mute">Browse categories</p>
                  <div className="flex flex-wrap gap-2">
                    {getCategories().map((c) => (
                      <button key={c.id} onClick={() => goCategory(c.id)} className="label border border-white/15 px-4 py-3 text-ivory/80 transition-colors hover:border-gold hover:text-gold">
                        {c.title}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {q && (
                <div className="mt-6" aria-live="polite">
                  {res.categories.length + res.products.length === 0 ? (
                    <p className="text-mute">
                      No demo items match “{q}”. The store's full range can be confirmed on WhatsApp.
                    </p>
                  ) : (
                    <>
                      {res.categories.length > 0 && (
                        <div className="mb-6 flex flex-wrap gap-2">
                          {res.categories.map((c) => (
                            <button key={c.id} onClick={() => goCategory(c.id)} className="label inline-flex items-center gap-2 border border-gold/40 px-4 py-3 text-gold hover:bg-gold hover:text-ink">
                              {c.title} <ArrowUpRight className="h-3.5 w-3.5" />
                            </button>
                          ))}
                        </div>
                      )}
                      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {res.products.map((p) => (
                          <li key={p.id}>
                            <button
                              onClick={() => {
                                closePanel();
                                openQuickView(p.id);
                              }}
                              className="group flex w-full items-center gap-4 bg-ink/60 p-3 text-left transition-colors hover:bg-ink"
                            >
                              <Img name={p.image} alt="" sizes="80px" className="block h-20 w-16 shrink-0 overflow-hidden" imgClassName="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                              <span className="min-w-0">
                                <span className="label block text-[0.6rem] text-mute">{getCategory(p.category)?.title}</span>
                                <span className="mt-1 block truncate font-semibold text-ivory group-hover:text-gold">{p.name}</span>
                                <span className="mt-1 block text-sm text-mute">{formatINR(p.price)} · demo price</span>
                              </span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              )}
              <p className="mt-8 text-xs text-mute/70">Tip: press “/” anywhere to search. Results show sample demo items only.</p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
