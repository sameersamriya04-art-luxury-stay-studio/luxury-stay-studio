import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useMemo, useState } from "react";
import { waLink } from "../config/site";
import { getCategories, getCategory, getProducts } from "../services/catalog";
import { useShop } from "../store/shop";
import { JaaliArt } from "./icons";
import ProductCard from "./ProductCard";
import SectionHeading from "./SectionHeading";

type Sort = "featured" | "low" | "high";

export default function Products() {
  const { filter, setFilter } = useShop();
  const [sort, setSort] = useState<Sort>("featured");

  const list = useMemo(() => {
    const items = getProducts().filter((p) => filter === "all" || p.category === filter);
    if (sort === "low") return [...items].sort((a, b) => a.price - b.price);
    if (sort === "high") return [...items].sort((a, b) => b.price - a.price);
    return items;
  }, [filter, sort]);

  const filters = [{ id: "all" as const, title: "All" }, ...getCategories().map((c) => ({ id: c.id, title: c.title }))];
  const activeTitle = filter === "all" ? "All pieces" : getCategory(filter)?.title;

  return (
    <section id="new-arrivals" aria-labelledby="products-title" className="section-y relative bg-ink">
      <div className="container-lux">
        <SectionHeading id="products-title" index="03" eyebrow="New Arrivals" title={["Featured", "Pieces"]} goldLine={1}>
          <p className="text-base leading-relaxed text-mute">
            Pick a size, add to your bag, then send the bag to the store on WhatsApp to check what's available.
          </p>
          <p className="owner-note mt-5 !p-4 text-xs">
            <strong className="text-gold">Demo catalogue.</strong> Products, prices and sizes below are sample content for this concept — not the store's
            actual inventory or stock.
          </p>
        </SectionHeading>

        {/* Filters */}
        <div className="sticky top-16 z-30 -mx-4 mt-14 border-y border-white/[0.07] bg-ink/90 px-4 py-3 backdrop-blur-xl sm:-mx-6 sm:px-6 md:top-20 lg:-mx-10 lg:px-10">
          <div className="flex items-center justify-between gap-4">
            <div className="-my-1 flex gap-1 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="group" aria-label="Filter by category">
              {filters.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFilter(f.id)}
                  aria-pressed={filter === f.id}
                  className={`label relative shrink-0 px-4 py-3 text-[0.62rem] transition-colors duration-300 ${filter === f.id ? "text-ink" : "text-ivory/70 hover:text-ivory"}`}
                >
                  {filter === f.id && <motion.span layoutId="filter-pill" className="absolute inset-0 bg-gold" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                  <span className="relative">{f.title}</span>
                </button>
              ))}
            </div>
            <label className="hidden shrink-0 items-center gap-2 md:flex">
              <span className="label text-[0.6rem] text-mute">Sort</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                className="label cursor-pointer border border-white/15 bg-coal px-3 py-2.5 text-[0.62rem] text-ivory focus:border-gold focus:outline-none"
              >
                <option value="featured">Featured</option>
                <option value="low">Price: low to high</option>
                <option value="high">Price: high to low</option>
              </select>
            </label>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between">
          <p className="text-sm text-mute" aria-live="polite">
            {activeTitle} · {list.length} demo {list.length === 1 ? "item" : "items"}
          </p>
          <label className="flex items-center gap-2 md:hidden">
            <span className="sr-only">Sort</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="label border border-white/15 bg-coal px-3 py-2.5 text-[0.6rem] text-ivory"
            >
              <option value="featured">Featured</option>
              <option value="low">Price ↑</option>
              <option value="high">Price ↓</option>
            </select>
          </label>
        </div>

        <motion.div layout className="mt-8 grid grid-cols-2 gap-x-3 gap-y-12 sm:gap-x-5 md:grid-cols-3 xl:grid-cols-4 xl:gap-x-7">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <ProductCard key={p.id} p={p} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        {list.length === 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid overflow-hidden border border-white/10 bg-coal md:grid-cols-2">
            <JaaliArt className="h-64 w-full md:h-full" />
            <div className="p-8 md:p-12">
              <p className="label text-gold">{activeTitle}</p>
              <h3 className="display-tight mt-4 text-3xl text-ivory md:text-4xl">Pieces coming soon to this demo</h3>
              <p className="mt-4 leading-relaxed text-mute">
                This collection will be filled with the store's own photography and range once it is shared. Until then, ask the store directly about
                what's in stock.
              </p>
              <a
                href={waLink(`Hello! I'd like to know about the ${activeTitle} available at Surprise The Mens Wear.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold mt-8"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Ask on WhatsApp</span>
              </a>
              <button onClick={() => setFilter("all")} className="label mt-4 block py-2 text-mute underline-offset-4 hover:text-ivory hover:underline">
                Show all pieces
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
