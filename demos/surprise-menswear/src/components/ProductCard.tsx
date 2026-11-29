import { motion } from "framer-motion";
import { Eye, Heart, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { formatINR, getCategory, type Product } from "../services/catalog";
import { useShop } from "../store/shop";
import Img from "./Img";

export default function ProductCard({ p, index }: { p: Product; index: number }) {
  const { addToCart, toggleWish, isWished, openQuickView, notify } = useShop();
  const oneSize = p.sizes.length === 1;
  const [size, setSize] = useState<string | null>(oneSize ? p.sizes[0] : null);
  const [shake, setShake] = useState(false);
  const wished = isWished(p.id);

  const add = () => {
    if (!size) {
      setShake(true);
      notify("Please select a size first");
      window.setTimeout(() => setShake(false), 550);
      return;
    }
    addToCart(p.id, size);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 50, rotateX: 8 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ delay: (index % 4) * 0.08, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col"
      style={{ transformPerspective: 1000 }}
      aria-label={p.name}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-coal">
        <button onClick={() => openQuickView(p.id)} className="block h-full w-full" data-cursor="view" aria-label={`Quick view: ${p.name}`}>
          <Img
            name={p.image}
            alt={p.alt}
            sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
            className="block h-full w-full"
            imgClassName="h-full w-full object-cover transition-transform duration-[1.2s] ease-lux group-hover:scale-110"
          />
          <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100" />
        </button>
        <span className="label pointer-events-none absolute left-3 top-3 bg-ink/75 px-2 py-1 text-[0.55rem] text-ivory/80 backdrop-blur">Demo item</span>
        <button
          onClick={() => toggleWish(p.id)}
          className={`absolute right-2 top-2 flex h-10 w-10 items-center justify-center rounded-full backdrop-blur transition-colors duration-300 ${
            wished ? "bg-gold text-ink" : "bg-ink/60 text-ivory hover:bg-ink"
          }`}
          aria-pressed={wished}
          aria-label={wished ? `Remove ${p.name} from wishlist` : `Save ${p.name} to wishlist`}
        >
          <motion.span key={String(wished)} initial={{ scale: 0.5 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 15 }}>
            <Heart className="h-[18px] w-[18px]" fill={wished ? "currentColor" : "none"} strokeWidth={1.6} />
          </motion.span>
        </button>
        <button
          onClick={() => openQuickView(p.id)}
          className="label absolute inset-x-3 bottom-3 hidden translate-y-3 items-center justify-center gap-2 bg-ivory/95 py-3 text-ink opacity-0 transition-all duration-500 ease-lux hover:bg-gold focus-visible:translate-y-0 focus-visible:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 md:flex"
          tabIndex={-1}
          aria-hidden="true"
        >
          <Eye className="h-4 w-4" /> Quick View
        </button>
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <p className="label text-[0.6rem] text-mute">{getCategory(p.category)?.title}</p>
        <h3 className="mt-1.5 text-[0.95rem] font-semibold leading-snug text-ivory md:text-base">{p.name}</h3>
        <p className="mt-1 text-sm text-ivory/80">
          {formatINR(p.price)} <span className="text-xs text-mute">· demo price</span>
        </p>

        <fieldset className={`mt-3 ${shake ? "shake" : ""}`}>
          <legend className="sr-only">Select size for {p.name} (sample sizes)</legend>
          <div className="flex flex-wrap gap-1.5">
            {p.sizes.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSize(s)}
                aria-pressed={size === s}
                className={`min-h-[34px] min-w-[38px] border px-2 text-xs font-semibold transition-colors duration-300 ${
                  size === s ? "border-gold bg-gold text-ink" : "border-white/15 text-ivory/75 hover:border-ivory/60"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="mt-4 grid grid-cols-[1fr_auto] gap-2">
          <button onClick={add} className="btn-gold !min-h-[44px] !gap-2 !px-2 !py-3 !text-[0.58rem] !tracking-[0.14em] sm:!px-3 sm:!tracking-[0.2em]">
            <ShoppingBag className="hidden h-4 w-4 shrink-0 sm:block" />
            <span>Add to Bag</span>
          </button>
          <button onClick={() => openQuickView(p.id)} className="btn-ghost !min-h-[44px] !w-11 !px-0 !py-3 !text-[0.6rem] xl:!w-auto xl:!px-3" aria-label={`Quick view ${p.name}`}>
            <Eye className="h-4 w-4" />
            <span className="hidden xl:inline">Quick View</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}
