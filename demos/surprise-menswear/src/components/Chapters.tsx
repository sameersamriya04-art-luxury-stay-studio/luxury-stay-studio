import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CHAPTERS } from "../data/catalog";
import Img from "./Img";

gsap.registerPlugin(ScrollTrigger);

/**
 * Pin-and-scroll storytelling. On large screens with motion allowed, the
 * section pins while images wipe in and chapter copy swaps. Elsewhere it
 * renders as a simple stacked story.
 */
export default function Chapters() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(root);
      const imgs = q("[data-ch-img]");
      const texts = q("[data-ch-text]");
      const nums = q("[data-ch-num]");
      gsap.set(imgs.slice(1), { clipPath: "inset(100% 0% 0% 0%)" });
      gsap.set(texts.slice(1), { autoAlpha: 0, y: 60 });
      gsap.set(nums.slice(1), { yPercent: 100 });

      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: { trigger: q("[data-ch-pin]")[0], start: "top top", end: () => `+=${window.innerHeight * 2.4}`, pin: true, scrub: 0.8, anticipatePin: 1 },
      });
      for (let i = 1; i < imgs.length; i++) {
        tl.to(texts[i - 1], { autoAlpha: 0, y: -60, duration: 0.5 }, i)
          .to(nums[i - 1], { yPercent: -100, duration: 0.6 }, i)
          .to(nums[i], { yPercent: 0, duration: 0.6 }, i)
          .to(imgs[i], { clipPath: "inset(0% 0% 0% 0%)", duration: 1 }, i)
          .fromTo(imgs[i].querySelector("img"), { scale: 1.3 }, { scale: 1, duration: 1.2 }, i)
          .to(imgs[i - 1], { scale: 0.92, filter: "brightness(0.4)", duration: 1 }, i)
          .to(texts[i], { autoAlpha: 1, y: 0, duration: 0.5 }, i + 0.45);
      }
      tl.to(q("[data-ch-bar]"), { scaleY: 1, ease: "none", duration: imgs.length }, 0);
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} aria-label="The edit, in three chapters" className="relative bg-coal">
      {/* Large screens: pinned story */}
      <div data-ch-pin className="relative hidden h-[100svh] overflow-hidden lg:block motion-reduce:hidden">
        <div className="container-lux grid h-full grid-cols-12 items-center gap-8">
          <div className="col-span-5 flex h-full flex-col justify-center">
            <p className="label text-gold">
              <span className="text-ivory/50">02</span> &nbsp;·&nbsp; The Edit, in Three Chapters
            </p>
            <div className="relative mt-8 flex gap-8">
              <div className="relative w-px bg-white/10" aria-hidden="true">
                <div data-ch-bar className="absolute inset-0 origin-top scale-y-0 bg-gold" />
              </div>
              <div className="flex-1">
                <div className="relative h-[8.5rem] overflow-hidden" aria-hidden="true">
                  {CHAPTERS.map((c) => (
                    <span key={c.no} data-ch-num className="display absolute left-0 top-0 text-[8.5rem] text-outline">
                      {c.no}
                    </span>
                  ))}
                </div>
                <div className="relative mt-6 min-h-[16rem]">
                  {CHAPTERS.map((c) => (
                    <div key={c.no} data-ch-text className="absolute inset-0">
                      <h3 className="display text-7xl text-ivory xl:text-8xl">{c.title}</h3>
                      <p className="mt-5 text-xl text-gold">{c.line}</p>
                      <p className="mt-4 max-w-md leading-relaxed text-mute">{c.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="relative col-span-6 col-start-7 h-[78vh]">
            {CHAPTERS.map((c, i) => (
              <div key={c.no} data-ch-img className="absolute inset-0 overflow-hidden" style={{ zIndex: i }}>
                <Img name={c.image} alt={c.alt} sizes="50vw" className="block h-full w-full" imgClassName="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Phones, tablets and reduced motion: stacked story */}
      <div className="section-y container-lux lg:hidden motion-reduce:lg:block">
        <p className="label text-gold">
          <span className="text-ivory/50">02</span> &nbsp;·&nbsp; The Edit, in Three Chapters
        </p>
        <div className="mt-10 space-y-16">
          {CHAPTERS.map((c) => (
            <article key={c.no} className="grid gap-6 sm:grid-cols-2 sm:items-center">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Img name={c.image} alt={c.alt} sizes="(min-width: 640px) 50vw, 100vw" className="block h-full w-full" imgClassName="h-full w-full object-cover" />
              </div>
              <div>
                <span className="display text-6xl text-outline">{c.no}</span>
                <h3 className="display mt-2 text-5xl text-ivory">{c.title}</h3>
                <p className="mt-3 text-lg text-gold">{c.line}</p>
                <p className="mt-3 leading-relaxed text-mute">{c.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
