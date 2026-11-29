import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { scrollToHash } from "../lib/scroll";
import { getCategories, type Category } from "../services/catalog";
import { useShop } from "../store/shop";
import { JaaliArt } from "./icons";
import Img from "./Img";
import SectionHeading from "./SectionHeading";

gsap.registerPlugin(ScrollTrigger);

// Editorial, asymmetric placement on large screens
const LAYOUT = [
  "lg:col-span-7 aspect-[4/5]",
  "lg:col-span-4 lg:col-start-9 lg:mt-56 aspect-[3/4]",
  "lg:col-span-5 lg:-mt-10 aspect-[3/4]",
  "lg:col-span-6 lg:col-start-7 lg:mt-36 aspect-[4/5]",
  "lg:col-span-7 lg:-mt-6 aspect-[4/3]",
  "lg:col-span-4 lg:col-start-9 lg:mt-40 aspect-[3/4]",
];

function CollectionCard({ c, i, onView }: { c: Category; i: number; onView: (c: Category) => void }) {
  const card = useRef<HTMLElement>(null);

  // Subtle 3D tilt that follows the pointer (fine pointers only)
  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !card.current) return;
    const r = card.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.current.style.setProperty("--rx", `${(-y * 5).toFixed(2)}deg`);
    card.current.style.setProperty("--ry", `${(x * 6).toFixed(2)}deg`);
  };
  const reset = () => {
    card.current?.style.setProperty("--rx", "0deg");
    card.current?.style.setProperty("--ry", "0deg");
  };

  const [layout, aspect] = [LAYOUT[i].replace(/aspect-\S+/, ""), LAYOUT[i].match(/aspect-\S+/)?.[0] ?? "aspect-[4/5]"];

  return (
    <article ref={card} data-col-card className={`group relative ${layout}`} style={{ perspective: "1200px" }} onPointerMove={onMove} onPointerLeave={reset}>
      <div className="transition-transform duration-700 ease-lux will-change-transform" style={{ transform: "rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg))" }}>
        <button
          onClick={() => onView(c)}
          className={`relative block w-full overflow-hidden bg-coal ${aspect}`}
          data-cursor="view"
          aria-label={`View the ${c.title} collection`}
        >
          <div data-clip className="absolute inset-0 overflow-hidden" style={{ clipPath: "inset(0% 0% 0% 0%)" }}>
            <div data-parallax className="absolute -inset-y-[12%] inset-x-0">
              {c.image ? (
                <Img
                  name={c.image}
                  alt={c.alt}
                  sizes="(min-width: 1024px) 50vw, (min-width: 640px) 50vw, 100vw"
                  className="block h-full w-full"
                  imgClassName="h-full w-full object-cover transition-transform duration-[1.4s] ease-lux group-hover:scale-[1.07]"
                />
              ) : (
                <JaaliArt className="h-full w-full transition-transform duration-[1.4s] ease-lux group-hover:scale-[1.07]" />
              )}
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
          </div>
          <span className="display absolute left-5 top-4 text-5xl text-outline md:text-7xl" aria-hidden="true">
            0{i + 1}
          </span>
          {!c.image && (
            <span className="label absolute right-4 top-5 border border-gold/40 bg-ink/70 px-2 py-1 text-[0.55rem] text-gold">Store photo to be added</span>
          )}
        </button>
        <div className="flex items-end justify-between gap-4 pt-5">
          <div>
            <h3 className="display-tight text-2xl text-ivory md:text-3xl">{c.title}</h3>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-mute">{c.description}</p>
          </div>
          <button
            onClick={() => onView(c)}
            className="label group/btn inline-flex shrink-0 items-center gap-2 py-3 text-gold"
            aria-label={`View ${c.title} collection`}
          >
            <span className="link-underline hidden sm:inline">View Collection</span>
            <span className="sm:hidden">View</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
          </button>
        </div>
      </div>
    </article>
  );
}

export default function Collections() {
  const root = useRef<HTMLElement>(null);
  const { setFilter } = useShop();

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-col-card]", root.current);
      cards.forEach((card, i) => {
        const clip = card.querySelector("[data-clip]");
        const par = card.querySelector("[data-parallax]");
        gsap.fromTo(
          card,
          { y: 80, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.2, delay: (i % 2) * 0.15, ease: "power3.out", scrollTrigger: { trigger: card, start: "top 88%", once: true } },
        );
        gsap.fromTo(
          clip,
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, delay: (i % 2) * 0.15, ease: "expo.inOut", scrollTrigger: { trigger: card, start: "top 88%", once: true } },
        );
        gsap.fromTo(par, { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true } });
      });
    });
    return () => mm.revert();
  }, []);

  const onView = (c: Category) => {
    setFilter(c.id);
    scrollToHash("#new-arrivals");
  };

  return (
    <section ref={root} id="collections" aria-labelledby="collections-title" className="section-y relative bg-ink">
      <div className="container-lux">
        <SectionHeading id="collections-title" index="01" eyebrow="The Collections" title={["Shop", "the Edit"]} goldLine={1}>
          <p className="text-base leading-relaxed text-mute">
            Six edits, from everyday tees to festive ethnic wear. Tap any collection to browse its pieces below.
          </p>
          <p className="demo-tag mt-5">Demo categories · to be confirmed with the store</p>
        </SectionHeading>

        <div className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 md:mt-24 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-10">
          {getCategories().map((c, i) => (
            <CollectionCard key={c.id} c={c} i={i} onView={onView} />
          ))}
        </div>
      </div>
    </section>
  );
}
