import { useEffect, useRef } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { gsap } from "../lib/smooth";
import { isFinePointer, prefersReducedMotion } from "../lib/env";
import { DIVISIONS, SERVICE_OPTIONS } from "../data/content";
import Img from "./Img";
import { onAnchorClick } from "./Header";

// Scroll to the enquiry form and pre-select a service there
export const requestQuote = (e, service) => {
  window.dispatchEvent(new CustomEvent("lss:prefill", { detail: { service } }));
  onAnchorClick(e, "#contact");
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
      className="svc-card group relative flex min-h-[560px] flex-col justify-end overflow-hidden border border-line bg-ink p-7 lg:min-h-[640px] lg:p-10"
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* Image: always visible on touch screens, brightens on hover on desktop */}
      <div className="absolute inset-0 opacity-100 transition-opacity duration-700 ease-luxe [@media(hover:hover)]:opacity-40 [@media(hover:hover)]:group-hover:opacity-100" aria-hidden="true">
        <Img name={d.image} sizes="(min-width: 1024px) 33vw, 100vw" className="h-full w-full scale-105 object-cover transition-transform duration-[1800ms] ease-luxe group-hover:scale-100" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/85 to-ink/30" />
      </div>
      <span className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gold transition-transform duration-700 ease-luxe group-hover:scale-x-100" aria-hidden="true" />
      <span className="absolute left-7 top-7 font-serif text-[64px] font-light italic leading-none text-gold lg:left-10 lg:top-10" aria-hidden="true">{d.num}</span>

      <div className="relative" style={{ transform: "translateZ(40px)" }}>
        <p className="eyebrow mb-3">Division {d.num}</p>
        <h3 className="font-serif text-[clamp(30px,2.6vw,40px)] font-light leading-[1.05]">{d.title}</h3>
        <p className="mt-4 text-[15px] leading-relaxed text-ivory/80">{d.lead}</p>
        <ul className="mt-5 space-y-2 text-[14px] text-ivory/80">
          {d.items.map((it) => (
            <li key={it} className="flex items-start gap-2"><Check size={15} className="mt-[3px] shrink-0 text-gold" aria-hidden="true" />{it}</li>
          ))}
        </ul>
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-ivory/15 pt-5">
          <p className="text-[11px] uppercase tracking-wide2 text-ivory/60">From <span className="ml-1 font-serif text-2xl normal-case tracking-normal text-gold">{d.from}</span></p>
          <a href="#contact" onClick={(e) => requestQuote(e, SERVICE_OPTIONS[i])} className="inline-flex min-h-[44px] items-center gap-2 text-[11px] font-medium uppercase tracking-wide2 text-gold">
            Request a Project Quote <ArrowUpRight size={14} aria-hidden="true" />
          </a>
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
            <h2 id="services-title" className="display text-[clamp(46px,7vw,104px)]">Three divisions.<br /><em className="text-gold">One studio.</em></h2>
          </div>
          <p className="max-w-md text-[16px] leading-relaxed text-ivory/65 lg:justify-self-end">
            Advertising, websites and property films — crafted with the same cinematic standard, remotely, for
            ambitious brands worldwide.
          </p>
        </div>
        <div className="svc-grid grid gap-px lg:grid-cols-3" style={{ perspective: "1400px" }}>
          {DIVISIONS.map((d, i) => <DivisionCard key={d.id} d={d} i={i} />)}
        </div>
        <p className="mt-10 max-w-3xl border-l-2 border-gold bg-charcoal px-6 py-5 text-[14px] leading-relaxed text-ivory/60">
          <span className="mb-1 block text-[11px] uppercase tracking-luxe text-gold">Remote-first production</span>
          We work from the photographs, footage, brand assets and briefs you supply, and create clearly disclosed
          AI-assisted visuals. On-location filming and drone flights are not part of our current services.
        </p>
      </div>
    </section>
  );
}
