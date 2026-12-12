import { useEffect, useRef } from "react";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { gsap } from "../lib/smooth";
import { isFinePointer, prefersReducedMotion } from "../lib/env";
import { DIVISIONS, SERVICE_OPTIONS } from "../data/content";
import Img from "./Img";
import { onAnchorClick } from "./Header";
import { setQuote } from "../lib/quote";

// Scroll to the enquiry form and pre-select a service there
export const requestQuote = (e, service) => {
  setQuote((s) => ({ interest: service, ...(s.mode === "bundle" ? { mode: "custom", bundle: null } : {}) }));
  onAnchorClick(e, "#enquire");
};

// Open the Packages section on a given category tab
export const viewPackages = (e, tab) => {
  window.dispatchEvent(new CustomEvent("lss:packages-tab", { detail: { tab } }));
  onAnchorClick(e, "#packages");
};

// Scroll to the portfolio with a category filter applied
export const exploreWork = (e, category) => {
  window.dispatchEvent(new CustomEvent("lss:filter", { detail: { category } }));
  onAnchorClick(e, "#work");
};

function DivisionCard({ d, i }) {
  const ref = useRef(null);
  // Subtle 3D tilt that follows the cursor (desktop only)
  useEffect(() => {
    const el = ref.current;
    if (!isFinePointer() || prefersReducedMotion()) return;
    const rx = gsap.quickTo(el, "rotationX", { duration: 0.6, ease: "power3" });
    const ry = gsap.quickTo(el, "rotationY", { duration: 0.6, ease: "power3" });
    const move = (e) => {
      const r = el.getBoundingClientRect();
      ry(((e.clientX - r.left) / r.width - 0.5) * 6);
      rx(-((e.clientY - r.top) / r.height - 0.5) * 6);
    };
    const leave = () => { rx(0); ry(0); };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); };
  }, []);

  return (
    <article
      ref={ref}
      id={`division-${d.id}`}
      className="svc-card group relative flex flex-col overflow-hidden border border-line bg-ink"
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* Media on top — never behind the text */}
      <div className="relative aspect-video overflow-hidden bg-charcoal">
        <Img name={d.image} alt={d.alt} sizes="(min-width: 1024px) 33vw, 100vw" className="h-full w-full object-cover transition-transform duration-[1800ms] ease-luxe group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" aria-hidden="true" />
        <span className="absolute bottom-3 left-6 font-serif text-[56px] font-light italic leading-none text-gold lg:left-9" aria-hidden="true">{d.num}</span>
        {d.caption && <span className="absolute right-3 top-3 bg-ink/75 px-2.5 py-1 text-[9px] uppercase tracking-wide2 text-ivory/70">{d.caption}</span>}
      </div>
      <span className="absolute inset-x-0 top-0 z-10 h-px origin-left scale-x-0 bg-gold transition-transform duration-700 ease-luxe group-hover:scale-x-100" aria-hidden="true" />

      <div className="flex flex-1 flex-col p-6 pt-5 lg:p-9 lg:pt-6" style={{ transform: "translateZ(30px)" }}>
        <p className="eyebrow mb-3">Division {d.num}</p>
        <h3 className="font-serif text-[clamp(28px,2.4vw,38px)] font-light leading-[1.05]">{d.title}</h3>
        <p className="mt-4 text-[15px] leading-relaxed text-ivory/75">{d.lead}</p>
        <ul className="mb-8 mt-5 space-y-2 text-[14px] text-ivory/80">
          {d.items.map((it) => (
            <li key={it} className="flex items-start gap-2"><Check size={15} className="mt-[3px] shrink-0 text-gold" aria-hidden="true" />{it}</li>
          ))}
        </ul>
        <div className="mt-8 border-t border-ivory/15 pt-5 lg:mt-auto">
          <p className="text-[11px] uppercase tracking-wide2 text-ivory/60">Starting from <span className="ml-1 font-serif text-2xl normal-case tracking-normal text-gold">{d.from}</span></p>
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href="#work" onClick={(e) => exploreWork(e, d.short)} className="btn btn-gold min-h-[46px] px-6">
              Explore Service <ArrowRight size={14} aria-hidden="true" />
            </a>
            <a href="#packages" onClick={(e) => viewPackages(e, ["ads", "web", "property"][i])} className="inline-flex min-h-[44px] items-center gap-2 text-[11px] font-medium uppercase tracking-wide2 text-gold">
              View Packages <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Services() {
  const root = useRef(null);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".svc-head > *", { autoAlpha: 0, y: 40 }, {
        autoAlpha: 1, y: 0, stagger: 0.1, duration: 1.2, ease: "expo.out",
        scrollTrigger: { trigger: ".svc-head", start: "top 85%" },
      });
      gsap.fromTo(".svc-card", { autoAlpha: 0, y: 80, rotationX: 10 }, {
        autoAlpha: 1, y: 0, rotationX: 0, stagger: 0.1, duration: 1.4, ease: "expo.out",
        scrollTrigger: { trigger: ".svc-grid", start: "top 85%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="services" className="relative bg-ink py-[16vh]" aria-labelledby="services-title">
      <div className="container-lux">
        <div className="svc-head mb-16 grid gap-8 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="eyebrow mb-6 flex items-center gap-4"><span className="h-px w-10 bg-gold" aria-hidden="true" />Our Services</p>
            <h2 id="services-title" className="display text-[clamp(46px,7vw,104px)]">Three divisions.<br /><em className="text-gold">One standard.</em></h2>
          </div>
          <p className="max-w-md text-[16px] leading-relaxed text-ivory/65 lg:justify-self-end">
            AI advertisements, premium websites and luxury property cinematics — crafted with the same cinematic
            standard, remotely, for ambitious brands worldwide.
          </p>
        </div>
        <div className="svc-grid grid gap-px lg:grid-cols-3" style={{ perspective: "1400px" }}>
          {DIVISIONS.map((d, i) => <DivisionCard key={d.id} d={d} i={i} />)}
        </div>
        <p className="mt-10 max-w-3xl border-l-2 border-gold bg-charcoal px-6 py-5 text-[14px] leading-relaxed text-ivory/60">
          <span className="mb-1 block text-[11px] uppercase tracking-luxe text-gold">Remote-first production</span>
          We work from the photographs, footage, brand assets and briefs you supply, and create clearly disclosed
          AI-assisted visuals. Property cinematics are produced remotely from client-provided property photos and footage —
          on-location filming and drone capture are not part of our current services.
        </p>
      </div>
    </section>
  );
}
