import { AnimatePresence, motion } from "framer-motion";
import { MapPin, Phone } from "lucide-react";
import { useEffect, useRef } from "react";
import { NAV_LINKS, SITE, telLink, waLink } from "../config/site";
import { useFocusTrap } from "../hooks/useFocusTrap";
import { lockScroll, scrollToHash } from "../lib/scroll";
import { useShop } from "../store/shop";
import { WhatsAppIcon } from "./icons";

export default function MobileMenu() {
  const { panel, closePanel, openPanel } = useShop();
  const open = panel === "menu";
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(ref, open, closePanel);
  useEffect(() => {
    lockScroll(open);
    if (!open) return;
    const onResize = () => window.innerWidth >= 1024 && closePanel();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open, closePanel]);

  const go = (href: string) => {
    closePanel();
    lockScroll(false);
    window.setTimeout(() => scrollToHash(href), 350);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          ref={ref}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-[65] flex flex-col bg-ink pt-20 lg:hidden"
          initial={{ clipPath: "circle(0% at calc(100% - 36px) 32px)" }}
          animate={{ clipPath: "circle(150% at calc(100% - 36px) 32px)" }}
          exit={{ clipPath: "circle(0% at calc(100% - 36px) 32px)" }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(198,164,106,0.16),transparent_60%)]" />
          <nav className="container-lux relative flex-1 overflow-y-auto" aria-label="Mobile">
            <ul className="space-y-1">
              {NAV_LINKS.map((l, i) => (
                <li key={l.href} className="overflow-hidden">
                  <motion.a
                    href={l.href}
                    onClick={(e) => {
                      e.preventDefault();
                      go(l.href);
                    }}
                    className="group flex items-baseline gap-4 py-2"
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.25 + i * 0.07, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span className="label text-gold">0{i + 1}</span>
                    <span className="display text-[13vw] text-ivory transition-colors group-hover:text-gold sm:text-7xl">{l.label}</span>
                  </motion.a>
                </li>
              ))}
            </ul>
            <motion.button
              onClick={() => openPanel("wishlist")}
              className="label mt-6 text-mute underline-offset-4 hover:text-ivory hover:underline"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              View wishlist
            </motion.button>
          </nav>
          <motion.div
            className="container-lux relative grid gap-3 border-t border-white/10 py-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            <p className="flex items-start gap-3 text-sm text-mute">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              {SITE.address.line1}, {SITE.address.line2}
            </p>
            <div className="grid grid-cols-2 gap-3">
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-gold !px-3">
                <WhatsAppIcon className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
              <a href={telLink()} className="btn-ghost !px-3">
                <Phone className="h-4 w-4" />
                <span>Call</span>
              </a>
            </div>
            <p className="label text-[0.55rem] text-mute/70">Demo contact — number to be confirmed by the store</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
