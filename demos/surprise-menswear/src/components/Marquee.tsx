import { getCategories } from "../services/catalog";

export default function Marquee() {
  const items = getCategories().map((c) => c.title);
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-white/[0.07] bg-ink py-6 md:py-8" aria-hidden="true">
      <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap md:gap-14">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 md:gap-14">
            <span className={`display text-4xl md:text-6xl ${i % 2 ? "text-outline" : "text-ivory/90"}`}>{t}</span>
            <span className="h-2 w-2 rotate-45 bg-gold" />
          </span>
        ))}
      </div>
    </div>
  );
}
