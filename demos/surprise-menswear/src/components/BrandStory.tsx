import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Img from "./Img";

gsap.registerPlugin(ScrollTrigger);

const HEADLINE = "Style is not just what you wear. It's how you show up.";

const PILLARS = [
  { t: "Everyday to Occasion", d: "From weekday basics to festive dressing — one place to put the look together." },
  { t: "Fit First", d: "Clothes that sit right — see the cut and the fabric in person before you decide." },
  { t: "Local & Personal", d: "A neighbourhood menswear store on Main Road, H Block — walk in and look around." },
];

export default function BrandStory() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(root);
      // Words fill from muted to ivory as you scroll (text masking)
      gsap.fromTo(q("[data-word]"), { opacity: 0.14 }, { opacity: 1, stagger: 0.08, ease: "none", scrollTrigger: { trigger: q("[data-words]")[0], start: "top 80%", end: "bottom 45%", scrub: true } });
      gsap.fromTo(q("[data-par-a]"), { yPercent: 10 }, { yPercent: -10, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(q("[data-par-b]"), { yPercent: 30 }, { yPercent: -25, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(
        q("[data-story-clip]"),
        { clipPath: "inset(12% 12% 12% 12%)" },
        { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: q("[data-story-clip]")[0], start: "top 90%", end: "top 30%", scrub: true } },
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="about" aria-labelledby="about-title" className="section-y relative overflow-hidden bg-coal">
      <div className="pointer-events-none absolute right-0 top-0 h-[60vmax] w-[60vmax] translate-x-1/3 -translate-y-1/3 rounded-full bg-[radial-gradient(circle,rgba(198,164,106,0.10),transparent_65%)]" />
      <div className="container-lux relative">
        <p className="label text-gold">
          <span className="text-ivory/50">05</span> &nbsp;·&nbsp; About the Store
        </p>
        <h2 id="about-title" data-words className="display mt-8 max-w-[15ch] text-[10.5vw] leading-[0.95] text-ivory sm:text-6xl lg:text-[5.4rem] xl:text-[6.2rem]">
          {HEADLINE.split(" ").map((w, i) => (
            <span key={i} data-word className={`inline-block ${/show|up\./i.test(w) ? "text-gold" : ""}`}>
              {w}&nbsp;
            </span>
          ))}
        </h2>

        <div className="mt-20 grid gap-12 lg:mt-28 lg:grid-cols-12 lg:gap-8">
          <div className="relative lg:col-span-5">
            <div data-story-clip className="relative aspect-[4/5] overflow-hidden">
              <div data-par-a className="absolute -inset-y-[10%] inset-x-0">
                <Img name="story-knit" alt="Man in a dark knitted shawl-collar sweater against a black backdrop" sizes="(min-width: 1024px) 40vw, 100vw" className="block h-full w-full" imgClassName="h-full w-full object-cover" />
              </div>
            </div>
            <div data-par-b className="absolute -bottom-10 -right-4 hidden w-[46%] overflow-hidden border-[6px] border-coal shadow-2xl sm:block lg:-right-16">
              <Img name="story-suit" alt="Man in a dark suit with arms crossed in low evening light" sizes="20vw" className="block aspect-[3/4]" imgClassName="h-full w-full object-cover" />
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 lg:pt-10">
            <p className="text-xl leading-relaxed text-ivory/90 md:text-2xl">
              <strong className="font-semibold text-ivory">Surprise The Mens Wear</strong> is a menswear store on Main Road, H Block, Sri Ganganagar — a
              place to find clothes for everyday life and the days that matter.
            </p>
            <p className="mt-6 leading-relaxed text-mute">
              This concept shows how the store could present itself online: the look, the edit, and an easy way to ask about pieces before you visit.
            </p>

            <div className="owner-note mt-8">
              <p className="label mb-2 text-gold">Owner to add · placeholder</p>
              <p>
                [The store's own story goes here, in the owner's words — for example, how Surprise started, what customers come in for, and what makes the
                store different. Nothing has been assumed.]
              </p>
            </div>

            <ul className="mt-12 grid gap-8 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {PILLARS.map((p, i) => (
                <li key={p.t} className="border-t border-white/10 pt-5">
                  <span className="label text-gold">0{i + 1}</span>
                  <h3 className="display-tight mt-3 text-lg text-ivory">{p.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mute">{p.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
