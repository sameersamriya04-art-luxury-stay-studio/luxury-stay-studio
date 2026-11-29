import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LOOKBOOK } from "../data/catalog";
import { imgSrc } from "../lib/img";
import Img from "./Img";

gsap.registerPlugin(ScrollTrigger);

/**
 * Horizontal fashion gallery. Desktop: pinned, scroll drives the track sideways
 * with per-card depth. Touch / reduced motion: native swipeable row with snap.
 */
export default function Lookbook() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const el = track.current!;
      const distance = () => el.scrollWidth - window.innerWidth;
      const tween = gsap.to(el, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${distance()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1 },
      });
      gsap.utils.toArray<HTMLElement>("[data-lb-card]", el).forEach((card) => {
        const img = card.querySelector("[data-lb-img]");
        gsap.fromTo(card, { rotateY: -14, z: -120 }, { rotateY: 10, z: 0, ease: "none", scrollTrigger: { trigger: card, containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
        gsap.fromTo(img, { xPercent: -10 }, { xPercent: 10, ease: "none", scrollTrigger: { trigger: card, containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
      });
      // Masked title: the image inside the letters drifts as you scroll
      gsap.fromTo("[data-lb-mask]", { backgroundPosition: "0% 40%" }, { backgroundPosition: "100% 60%", ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: () => `+=${distance() + window.innerHeight}`, scrub: true } });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} aria-labelledby="lookbook-title" className="relative overflow-hidden bg-ink py-24 lg:flex lg:h-[100svh] lg:items-center lg:py-0">
      <div
        ref={track}
        className="flex snap-x snap-mandatory items-center gap-5 overflow-x-auto px-4 pb-4 [scrollbar-width:none] sm:px-6 lg:snap-none lg:gap-10 lg:overflow-visible lg:px-10 lg:pb-0 [&::-webkit-scrollbar]:hidden"
        style={{ perspective: "1400px" }}
        data-lenis-prevent-touch
      >
        <div className="w-[82vw] shrink-0 snap-start sm:w-[60vw] lg:w-[38vw]">
          <p className="label text-gold">
            <span className="text-ivory/50">04</span> &nbsp;·&nbsp; Lookbook
          </p>
          <h2
            id="lookbook-title"
            data-lb-mask
            className="display mt-5 bg-clip-text text-[19vw] leading-[0.85] text-transparent sm:text-[12vw] lg:text-[9vw]"
            style={{ backgroundImage: `url(${imgSrc("g-6", true)})`, backgroundSize: "180% auto", backgroundPosition: "0% 40%", WebkitBackgroundClip: "text" }}
          >
            Styled
            <br />
            to Stand
            <br />
            Out
          </h2>
          <p className="mt-6 max-w-sm leading-relaxed text-mute">
            Styling ideas for every occasion — from sharp formals to easy weekends. <span className="hidden lg:inline">Keep scrolling.</span>
            <span className="lg:hidden">Swipe to explore.</span>
          </p>
          <p className="mt-4 text-xs text-mute/70">Representative styling imagery, not store photography.</p>
        </div>
        {LOOKBOOK.map((l, i) => (
          <figure key={l.image} data-lb-card className="group w-[72vw] shrink-0 snap-center sm:w-[44vw] lg:w-[26vw]" style={{ transformStyle: "preserve-3d" }}>
            <div className={`relative overflow-hidden bg-coal ${i % 2 ? "aspect-[3/4] lg:mt-24" : "aspect-[4/5] lg:-mt-16"}`}>
              <div data-lb-img className="absolute -inset-x-[12%] inset-y-0">
                <Img name={l.image} alt={l.alt} sizes="(min-width: 1024px) 30vw, 75vw" className="block h-full w-full" imgClassName="h-full w-full object-cover transition-transform duration-[1.4s] ease-lux group-hover:scale-105" />
              </div>
            </div>
            <figcaption className="mt-4 flex items-baseline gap-3">
              <span className="label text-gold">Look {String(i + 1).padStart(2, "0")}</span>
              <span className="text-sm text-ivory/80">{l.title}</span>
            </figcaption>
          </figure>
        ))}
        <div className="w-4 shrink-0 lg:w-[10vw]" aria-hidden="true" />
      </div>
    </section>
  );
}
