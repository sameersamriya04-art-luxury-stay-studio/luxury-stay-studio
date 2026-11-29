import { motion } from "framer-motion";
import { Heart, Search, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";
import { NAV_LINKS } from "../config/site";
import { useShop } from "../store/shop";
import Logo from "./Logo";

export default function Nav() {
  const { cartCount, wishlist, openPanel, panel, closePanel } = useShop();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState("#top");
  const menuOpen = panel === "menu";

  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 40);
        setHidden(y > 640 && y > last + 4);
        if (y < last - 4 || y < 640) setHidden(false);
        last = y;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the nav item for the section in view
  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href);
    const els = ids.map((h) => document.querySelector(h)).filter(Boolean) as Element[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive("#" + e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <motion.header
      className={`fixed inset-x-0 top-0 z-[70] transition-[background-color,border-color,backdrop-filter] duration-500 ${
        scrolled && !menuOpen ? "border-b border-white/[0.06] bg-ink/85 backdrop-blur-xl" : "border-b border-transparent bg-transparent"
      }`}
      animate={{ y: hidden && !menuOpen ? "-100%" : "0%" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav className="container-lux flex h-16 items-center justify-between md:h-20" aria-label="Main">
        <a href="#top" className="relative z-[2] -m-2 p-2" aria-label="SURPRISE — back to top">
          <Logo />
        </a>

        <ul className="hidden items-center gap-9 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`label link-underline py-2 transition-colors ${active === l.href ? "text-gold" : "text-ivory/80 hover:text-ivory"}`}
                aria-current={active === l.href ? "location" : undefined}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="relative z-[2] flex items-center gap-0.5 sm:gap-1">
          <button className="icon-btn" aria-label="Search products" onClick={() => openPanel("search")}>
            <Search className="h-[19px] w-[19px]" strokeWidth={1.6} />
          </button>
          <button className="icon-btn hidden xs:inline-flex" aria-label={`Wishlist, ${wishlist.length} saved`} onClick={() => openPanel("wishlist")}>
            <Heart className="h-[19px] w-[19px]" strokeWidth={1.6} />
            {wishlist.length > 0 && <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />}
          </button>
          <button className="icon-btn" aria-label={`Shopping bag, ${cartCount} item${cartCount === 1 ? "" : "s"}`} onClick={() => openPanel("cart")}>
            <ShoppingBag className="h-[19px] w-[19px]" strokeWidth={1.6} />
            {cartCount > 0 && (
              <motion.span
                key={cartCount}
                initial={{ scale: 0.4 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 18 }}
                className="absolute right-0.5 top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-gold px-1 text-[10px] font-bold text-ink"
                aria-hidden="true"
              >
                {cartCount}
              </motion.span>
            )}
          </button>
          <button
            className="icon-btn lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => (menuOpen ? closePanel() : openPanel("menu"))}
          >
            <span className="relative block h-3 w-6" aria-hidden="true">
              <span className={`absolute left-0 block h-px w-6 bg-ivory transition-transform duration-500 ease-lux ${menuOpen ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 block h-px bg-ivory transition-all duration-500 ease-lux ${menuOpen ? "top-1.5 w-6 -rotate-45" : "top-3 w-4"}`} />
            </span>
          </button>
        </div>
      </nav>
    </motion.header>
  );
}
