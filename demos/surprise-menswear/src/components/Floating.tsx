import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, X } from "lucide-react";
import { useEffect, useState } from "react";
import { waLink } from "../config/site";
import { scrollToHash } from "../lib/scroll";
import { useShop } from "../store/shop";
import { WhatsAppIcon } from "./icons";

/** Floating WhatsApp, back-to-top, toasts and the one-time demo notice. */
export default function Floating({ ready }: { ready: boolean }) {
  const { toasts } = useShop();
  const [showTop, setShowTop] = useState(false);
  const [notice, setNotice] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > window.innerHeight * 1.2);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!ready) return;
    let seen = false;
    try {
      seen = sessionStorage.getItem("surprise-demo-notice") === "1";
    } catch {
      /* ignore */
    }
    if (seen) return;
    const t = window.setTimeout(() => setNotice(true), 2600);
    return () => window.clearTimeout(t);
  }, [ready]);

  const dismiss = () => {
    setNotice(false);
    try {
      sessionStorage.setItem("surprise-demo-notice", "1");
    } catch {
      /* ignore */
    }
  };

  return (
    <>
      {/* Right-side controls */}
      <div className="fixed bottom-4 right-4 z-[60] flex flex-col items-end gap-3 pb-[env(safe-area-inset-bottom)] sm:bottom-6 sm:right-6">
        <AnimatePresence>
          {showTop && (
            <motion.button
              initial={{ opacity: 0, y: 16, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.8 }}
              onClick={() => scrollToHash("#top")}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-coal/90 text-ivory backdrop-blur transition-colors hover:border-gold hover:text-gold active:scale-95"
              aria-label="Back to top"
            >
              <ArrowUp className="h-5 w-5" strokeWidth={1.6} />
            </motion.button>
          )}
        </AnimatePresence>
        <motion.a
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex h-14 items-center gap-3 rounded-full bg-gold pl-4 pr-4 text-ink shadow-[0_12px_40px_-8px_rgba(198,164,106,0.55)] transition-[padding] duration-500 ease-lux hover:pr-6 active:scale-95"
          aria-label="Chat on WhatsApp (provisional demo contact)"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={ready ? { opacity: 1, scale: 1 } : undefined}
          transition={{ delay: 1.4, type: "spring", stiffness: 260, damping: 18 }}
        >
          <span className="relative flex h-6 w-6 items-center justify-center">
            <span className="absolute inset-0 animate-ping rounded-full bg-ink/20 motion-reduce:hidden" />
            <WhatsAppIcon className="relative h-6 w-6" />
          </span>
          <span className="flex max-w-0 flex-col overflow-hidden whitespace-nowrap leading-tight transition-[max-width] duration-500 ease-lux group-hover:max-w-[12rem] group-focus-visible:max-w-[12rem]">
            <span className="text-sm font-bold">Chat on WhatsApp</span>
            <span className="text-[0.6rem] font-semibold uppercase tracking-wider opacity-70">Demo contact</span>
          </span>
        </motion.a>
      </div>

      {/* Toasts */}
      <div className="pointer-events-none fixed inset-x-0 bottom-24 z-[95] flex flex-col items-center gap-2 px-4" aria-live="polite" role="status">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.p
              key={t.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10 }}
              className="border border-gold/30 bg-coal/95 px-5 py-3 text-sm text-ivory shadow-2xl backdrop-blur"
            >
              {t.text}
            </motion.p>
          ))}
        </AnimatePresence>
      </div>

      {/* Demo notice */}
      <AnimatePresence>
        {notice && (
          <motion.aside
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-4 left-4 z-[61] max-w-[min(360px,calc(100vw-6.5rem))] border border-gold/30 bg-coal/95 p-3 pr-9 text-[0.7rem] sm:p-4 sm:pr-10 sm:text-xs leading-relaxed text-ivory/85 shadow-2xl backdrop-blur sm:bottom-6 sm:left-6"
            aria-label="Demo notice"
          >
            <p className="label mb-1.5 text-[0.6rem] text-gold">Concept website demo</p>
            <span className="hidden sm:inline">Prepared to show how Surprise The Mens Wear could look online. </span>Products, prices and contact details are placeholders until confirmed by the store.
            <button onClick={dismiss} className="absolute right-1 top-1 flex h-9 w-9 items-center justify-center text-mute hover:text-ivory" aria-label="Dismiss demo notice">
              <X className="h-4 w-4" />
            </button>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
