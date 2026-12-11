import { useEffect, useRef } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { gsap } from "../lib/smooth";
import { prefersReducedMotion } from "../lib/env";
import { CUSTOM_PLANS, PRICING, SERVICE_OPTIONS } from "../data/content";
import { requestQuote } from "./Services";

const SERVICE_FOR = { "ai-ads": SERVICE_OPTIONS[0], web: SERVICE_OPTIONS[1], property: SERVICE_OPTIONS[2] };

export default function Pricing() {
  const root = useRef(null);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".pr-card", { autoAlpha: 0, y: 60 }, {
        autoAlpha: 1, y: 0, stagger: 0.1, duration: 1.2, ease: "expo.out",
        scrollTrigger: { trigger: ".pr-grid", start: "top 85%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="pricing" className="bg-ink py-[16vh]" aria-labelledby="pricing-title">
      <div className="container-lux">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="eyebrow mb-6 flex items-center gap-4"><span className="h-px w-10 bg-gold" aria-hidden="true" />Pricing</p>
            <h2 id="pricing-title" className="display text-[clamp(46px,7vw,104px)]">Clear starting <em className="text-gold">points.</em></h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-ivory/60 lg:justify-self-end">
            Transparent starting prices in USD. Final quotations depend on project scope, complexity and deliverables — and the
            assets you supply — and are confirmed in a written quote before any work begins.
          </p>
        </div>

        <div className="pr-grid mt-14 grid gap-6 lg:grid-cols-3">
          {PRICING.map((p) => (
            <article key={p.id} className={`pr-card relative flex flex-col border p-8 lg:p-10 ${p.featured ? "border-gold bg-charcoal" : "border-line bg-ink"}`}>
              {p.featured && <span className="absolute -top-3 left-8 bg-gold px-3 py-1 text-[10px] font-medium uppercase tracking-wide2 text-ink">Signature</span>}
              <h3 className="font-serif text-[28px] font-light uppercase leading-tight tracking-[0.04em]">{p.name}</h3>
              {p.sub && <p className="mt-1 text-[12px] uppercase tracking-wide2 text-ivory/50">{p.sub}</p>}
              <p className="mt-5 text-[11px] uppercase tracking-wide2 text-ivory/50">{p.note}</p>
              <p className="font-serif text-[56px] font-light leading-none text-gold">{p.from}<span className="ml-2 align-middle font-sans text-[12px] uppercase tracking-wide2 text-ivory/50">USD</span></p>
              <ul className="mt-8 flex-1 space-y-3 text-[15px] text-ivory/75">
                {p.items.map((it) => (
                  <li key={it} className="flex items-start gap-3"><Check size={16} className="mt-[3px] shrink-0 text-gold" aria-hidden="true" />{it}</li>
                ))}
              </ul>
              <a href="#contact" onClick={(e) => requestQuote(e, SERVICE_FOR[p.id])} className={`btn mt-10 w-full ${p.featured ? "btn-gold" : "btn-ghost"}`}>
                Request a Project Quote <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>

        <div className="mt-6 border border-line">
          <div className="flex flex-col gap-4 border-b border-line bg-charcoal p-7 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-serif text-[clamp(26px,2.4vw,34px)] font-light uppercase tracking-[0.06em]">Custom projects available</p>
              <p className="mt-1 text-[14px] text-ivory/60">Final quotations depend on project scope, complexity and deliverables.</p>
            </div>
            <a href="#contact" onClick={(e) => requestQuote(e, "Other")} className="btn btn-gold shrink-0">Request a Custom Quote <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
          <div className="grid gap-px bg-line md:grid-cols-3">
            {CUSTOM_PLANS.map((c) => (
              <div key={c.name} className="flex flex-col bg-ink p-7">
                <p className="text-[11px] uppercase tracking-wide2 text-gold">Custom quotation</p>
                <h3 className="mt-2 font-serif text-[24px] font-light">{c.name}</h3>
                <p className="mt-2 flex-1 text-[14px] leading-relaxed text-ivory/60">{c.text}</p>
                <a href="#contact" onClick={(e) => requestQuote(e, c.service)} className="mt-5 inline-flex min-h-[44px] items-center gap-2 text-[11px] font-medium uppercase tracking-wide2 text-gold">
                  {c.service === "Property Cinematics" ? "Discuss a Property Campaign" : "Request a Custom Quote"} <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
