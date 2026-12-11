import { useEffect, useRef } from "react";
import { gsap } from "../lib/smooth";
import { prefersReducedMotion } from "../lib/env";
import { CASES } from "../data/content";
import Img from "./Img";

// Honest case studies of self-initiated work: brief, approach, what was delivered.
export default function CaseStudies() {
  const root = useRef(null);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".cs-item").forEach((el) => {
        gsap.fromTo(el.querySelector(".cs-img"), { clipPath: "inset(10% 10% 10% 10%)" }, {
          clipPath: "inset(0% 0% 0% 0%)", ease: "none",
          scrollTrigger: { trigger: el, start: "top 90%", end: "top 40%", scrub: true },
        });
        gsap.fromTo(el.querySelectorAll(".cs-text > *"), { autoAlpha: 0, y: 30 }, {
          autoAlpha: 1, y: 0, stagger: 0.08, duration: 1, ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 75%" },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="case-studies" className="bg-ink py-[14vh]" aria-labelledby="cases-title">
      <div className="container-lux">
        <p className="eyebrow mb-6 flex items-center gap-4"><span className="h-px w-10 bg-gold" aria-hidden="true" />Featured Projects</p>
        <h2 id="cases-title" className="display text-[clamp(42px,6vw,88px)]">Case <em className="text-gold">studies.</em></h2>
        <div className="mt-16 space-y-24">
          {CASES.map((c, i) => (
            <article key={c.title} className={`cs-item grid items-center gap-10 lg:grid-cols-12 ${i % 2 ? "lg:[&>figure]:order-2" : ""}`}>
              <figure className="cs-img overflow-hidden lg:col-span-7">
                <Img name={c.image} alt={c.alt} sizes="(min-width: 1024px) 58vw, 100vw" className="aspect-[16/10] w-full object-cover" />
              </figure>
              <div className="cs-text lg:col-span-5">
                <p className="eyebrow">{c.division}</p>
                <h3 className="mt-3 font-serif text-[clamp(30px,3vw,46px)] font-light leading-tight">{c.title}</h3>
                <dl className="mt-6 space-y-4 text-[15px] leading-relaxed">
                  <div><dt className="text-[11px] uppercase tracking-wide2 text-gold">Brief</dt><dd className="mt-1 text-ivory/70">{c.brief}</dd></div>
                  <div><dt className="text-[11px] uppercase tracking-wide2 text-gold">Approach</dt><dd className="mt-1 text-ivory/70">{c.approach}</dd></div>
                  <div><dt className="text-[11px] uppercase tracking-wide2 text-gold">Delivered</dt><dd className="mt-1 text-ivory/70">{c.delivered}</dd></div>
                </dl>
                <p className="mt-6 text-[10px] uppercase tracking-wide2 text-ivory/40">{c.label}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
