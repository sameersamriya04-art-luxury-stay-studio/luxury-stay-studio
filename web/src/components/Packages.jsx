import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Table2, X } from "lucide-react";
import { gsap } from "../lib/smooth";
import { prefersReducedMotion } from "../lib/env";
import {
  BUNDLE_NOTE, BUNDLES, CATEGORIES, MAINTENANCE, MAINTENANCE_EXCLUSIONS, MAINTENANCE_NOTE, PACKAGE_BY_ID, PRICING_TERMS, usd,
} from "../data/pricing";
import { chooseBundle, choosePackage, setQuote, useQuote } from "../lib/quote";
import { onAnchorClick } from "./Header";

const TABS = [...CATEGORIES.map((c) => ({ id: c.id, name: c.name })), { id: "bundles", name: "Combined Packages" }];

function PackageCard({ p, cat, selected }) {
  const plan = p.maintenance ? MAINTENANCE[p.maintenance] : null;
  return (
    <article className={`relative flex flex-col border p-7 transition-colors duration-500 lg:p-8 ${selected ? "border-gold bg-charcoal" : p.recommended ? "border-gold/50 bg-ink" : "border-line bg-ink hover:border-gold/40"}`} aria-label={`${cat.name} — ${p.name} package`}>
      {p.recommended && <span className="absolute -top-3 left-7 bg-gold px-3 py-1 text-[10px] font-medium uppercase tracking-wide2 text-ink">Balanced choice</span>}
      <p className="text-[11px] uppercase tracking-wide2 text-gold">{cat.name}</p>
      <h4 className="mt-2 font-serif text-[30px] font-light uppercase tracking-[0.04em]">{p.name}</h4>
      <p className="mt-4 font-serif text-[50px] font-light leading-none text-gold">{usd(p.price)}</p>
      <p className="mt-1 text-[11px] uppercase tracking-wide2 text-ivory/50">{cat.id === "web" ? "One-time" : "Per project"} · USD</p>
      {plan && (
        <p className="mt-3 border-l-2 border-gold/60 pl-3 text-[13px] text-ivory/75">
          Optional maintenance: <span className="text-gold">{usd(plan.monthly)}/month</span> <span className="text-ivory/50">({plan.name})</span>
        </p>
      )}
      <p className="mt-4 text-[14px] italic leading-relaxed text-ivory/60">{p.forWho}</p>
      <ul className="mt-5 flex-1 space-y-2.5 text-[14px] text-ivory/80">
        {p.deliverables.map((d) => (
          <li key={d} className="flex items-start gap-2.5"><Check size={15} className="mt-[3px] shrink-0 text-gold" aria-hidden="true" />{d}</li>
        ))}
      </ul>
      <a
        href={cat.id === "web" ? "#builder" : "#enquire"}
        onClick={(e) => { choosePackage(p.id); onAnchorClick(e, cat.id === "web" ? "#builder" : "#enquire"); }}
        className={`btn mt-8 w-full ${selected || p.recommended ? "btn-gold" : "btn-ghost"}`}
        aria-pressed={selected}
      >
        {selected ? "Selected — Continue" : "Choose This Plan"} <ArrowRight size={14} aria-hidden="true" />
      </a>
      {cat.id === "web" && <p className="mt-2 text-center text-[11px] text-ivory/45">Opens the builder so you can add or decline maintenance.</p>}
    </article>
  );
}

function CompareTable({ cat }) {
  const rows = Object.keys(cat.packages[0].compare);
  return (
    <div className="mt-6 overflow-x-auto border border-line" role="region" aria-label={`Compare ${cat.name} packages`} tabIndex={0}>
      <table className="w-full min-w-[620px] border-collapse text-left text-[14px]">
        <caption className="sr-only">{cat.name} package comparison</caption>
        <thead>
          <tr className="bg-charcoal">
            <th scope="col" className="p-4 text-[11px] font-normal uppercase tracking-wide2 text-ivory/50">Feature</th>
            {cat.packages.map((p) => (
              <th key={p.id} scope="col" className="p-4 font-serif text-[20px] font-light">{p.name}<span className="block font-sans text-[13px] text-gold">{usd(p.price)}</span></th>
            ))}
          </tr>
        </thead>
        <tbody>
          {cat.id === "web" && (
            <tr className="border-t border-line">
              <th scope="row" className="p-4 font-normal text-ivory/60">Optional maintenance</th>
              {cat.packages.map((p) => <td key={p.id} className="p-4 text-ivory/80">{MAINTENANCE[p.maintenance].name} · {usd(MAINTENANCE[p.maintenance].monthly)}/month</td>)}
            </tr>
          )}
          {rows.map((r) => (
            <tr key={r} className="border-t border-line">
              <th scope="row" className="p-4 font-normal text-ivory/60">{r}</th>
              {cat.packages.map((p) => <td key={p.id} className="p-4 text-ivory/80">{p.compare[r]}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function MaintenancePlans() {
  return (
    <div className="mt-14 border-t border-line pt-12" id="maintenance">
      <p className="eyebrow">Website maintenance · monthly, optional</p>
      <h4 className="mt-3 font-serif text-[clamp(28px,3vw,42px)] font-light">Care plans for each website package.</h4>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ivory/60">Each website package has its own optional care plan, billed monthly — not a one-time fee. You can add or decline it when you build your package.</p>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {CATEGORIES[0].packages.map((p) => {
          const m = MAINTENANCE[p.maintenance];
          return (
            <div key={m.id} className="flex flex-col border border-line bg-ink p-7">
              <p className="text-[11px] uppercase tracking-wide2 text-ivory/50">For the {p.name} website</p>
              <h5 className="mt-2 font-serif text-[26px] font-light">{m.name}</h5>
              <p className="mt-2 font-serif text-[38px] font-light leading-none text-gold">{usd(m.monthly)}<span className="ml-1 font-sans text-[13px] text-ivory/50">/month</span></p>
              <ul className="mt-5 space-y-2 text-[14px] text-ivory/75">
                {m.includes.map((i) => <li key={i} className="flex items-start gap-2.5"><Check size={14} className="mt-[4px] shrink-0 text-gold" aria-hidden="true" />{i}</li>)}
              </ul>
            </div>
          );
        })}
      </div>
      <div className="mt-6 grid gap-6 border border-line bg-charcoal p-7 md:grid-cols-2">
        <div>
          <p className="text-[11px] uppercase tracking-wide2 text-gold">Maintenance does not include</p>
          <ul className="mt-3 space-y-1.5 text-[14px] text-ivory/70">
            {MAINTENANCE_EXCLUSIONS.map((x) => <li key={x} className="flex items-start gap-2.5"><X size={14} className="mt-[4px] shrink-0 text-ivory/40" aria-hidden="true" />{x}</li>)}
          </ul>
        </div>
        <p className="self-end text-[14px] leading-relaxed text-ivory/60">{MAINTENANCE_NOTE}</p>
      </div>
    </div>
  );
}

function BundleCard({ b, selected }) {
  return (
    <article className={`flex flex-col border p-7 lg:p-8 ${selected ? "border-gold bg-charcoal" : "border-line bg-ink hover:border-gold/40"} transition-colors duration-500`} aria-label={`${b.name} combined package`}>
      <p className="text-[11px] uppercase tracking-wide2 text-gold">Combined package</p>
      <h4 className="mt-2 font-serif text-[clamp(26px,2.4vw,32px)] font-light uppercase leading-tight tracking-[0.04em]">{b.name}</h4>
      <p className="mt-3 text-[14px] italic leading-relaxed text-ivory/60">{b.forWho}</p>
      <ul className="mt-5 space-y-2.5 text-[14px] text-ivory/80">
        {b.components.map((id) => {
          const p = PACKAGE_BY_ID[id];
          return <li key={id} className="flex items-start gap-2.5"><Check size={15} className="mt-[3px] shrink-0 text-gold" aria-hidden="true" /><span>{p.categoryName}: {p.name} <span className="text-ivory/45">— {usd(p.price)} standalone value</span></span></li>;
        })}
        {b.extras.map((x) => <li key={x} className="flex items-start gap-2.5"><Check size={15} className="mt-[3px] shrink-0 text-gold/60" aria-hidden="true" />{x}</li>)}
      </ul>
      <div className="mt-auto pt-7">
        <div className="flex items-end justify-between gap-4 border-t border-line pt-5">
          <div>
            <p className="text-[11px] uppercase tracking-wide2 text-ivory/50">Standalone value</p>
            <p className="font-serif text-[22px] text-ivory/70">{usd(b.standalone)}</p>
          </div>
          <div className="text-right">
            <p className="text-[11px] uppercase tracking-wide2 text-ivory/50">Bundle price</p>
            <p className="font-serif text-[40px] font-light leading-none text-gold">{usd(b.price)}</p>
          </div>
        </div>
        <a href="#enquire" onClick={(e) => { chooseBundle(b.id); onAnchorClick(e, "#enquire"); }} className={`btn mt-6 w-full ${selected ? "btn-gold" : "btn-ghost"}`} aria-pressed={selected}>
          {selected ? "Selected — Continue" : "Choose This Plan"} <ArrowRight size={14} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

export default function Packages() {
  const root = useRef(null);
  const [tab, setTab] = useState("web");
  const [compare, setCompare] = useState(false);
  const q = useQuote();

  // Services section "Explore/Request" buttons can open a specific tab
  useEffect(() => {
    const onTab = (e) => e.detail && TABS.some((t) => t.id === e.detail.tab) && setTab(e.detail.tab);
    window.addEventListener("lss:packages-tab", onTab);
    return () => window.removeEventListener("lss:packages-tab", onTab);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".pk-head > *", { autoAlpha: 0, y: 40 }, {
        autoAlpha: 1, y: 0, stagger: 0.1, duration: 1.2, ease: "expo.out",
        scrollTrigger: { trigger: ".pk-head", start: "top 85%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const cat = CATEGORIES.find((c) => c.id === tab);

  return (
    <section ref={root} id="packages" className="bg-ink py-[16vh]" aria-labelledby="packages-title">
      <div className="container-lux">
        <div className="pk-head grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-6 flex items-center gap-4"><span className="h-px w-10 bg-gold" aria-hidden="true" />Packages &amp; Pricing</p>
            <h2 id="packages-title" className="display text-[clamp(38px,5.6vw,84px)] uppercase">The right creative solution <em className="normal-case text-gold">for your brand.</em></h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] leading-relaxed text-ivory/65">
              Choose a focused service package or combine multiple LSS services into one custom creative solution. Every project is scoped around your goals, requirements and budget.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href="#builder" onClick={(e) => onAnchorClick(e, "#builder")} className="btn btn-gold">Build Your Custom Package <ArrowRight size={14} aria-hidden="true" /></a>
              <a href="#enquire" onClick={(e) => { setQuote({ mode: "custom", bundle: null, interest: "Custom project" }); onAnchorClick(e, "#enquire"); }} className="btn btn-ghost">Request a Custom Quote</a>
            </div>
          </div>
        </div>

        {/* Category tabs */}
        <div className="mt-14 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Package categories">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`pk-tab-${t.id}`}
              aria-selected={tab === t.id}
              aria-controls="pk-panel"
              onClick={() => { setTab(t.id); setCompare(false); }}
              className={`min-h-[44px] shrink-0 border px-5 text-[11px] uppercase tracking-wide2 transition-colors duration-300 ${tab === t.id ? "border-gold bg-gold text-ink" : "border-line text-ivory/70 hover:border-gold hover:text-gold"}`}
            >
              {t.name}
            </button>
          ))}
        </div>

        <div id="pk-panel" role="tabpanel" aria-labelledby={`pk-tab-${tab}`} className="mt-10">
          {cat ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h3 className="font-serif text-[clamp(26px,2.6vw,36px)] font-light">{cat.name} packages</h3>
                <button type="button" onClick={() => setCompare((v) => !v)} aria-expanded={compare} className="inline-flex min-h-[44px] items-center gap-2 border border-line px-4 text-[11px] uppercase tracking-wide2 text-ivory/80 hover:border-gold hover:text-gold">
                  <Table2 size={14} aria-hidden="true" /> {compare ? "Hide comparison" : "Compare Packages"}
                </button>
              </div>
              {compare && <CompareTable cat={cat} />}
              <div className="mt-8 grid gap-6 lg:grid-cols-3">
                {cat.packages.map((p) => <PackageCard key={p.id} p={p} cat={cat} selected={q.mode === "custom" && q[cat.id] === p.id} />)}
              </div>
              <ul className="mt-6 grid gap-2 border border-line bg-charcoal p-6 text-[13px] text-ivory/65 sm:grid-cols-2">
                {cat.notes.map((n) => <li key={n} className="flex items-start gap-2"><span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-gold" aria-hidden="true" />{n}</li>)}
              </ul>
              {cat.id === "web" && <MaintenancePlans />}
            </>
          ) : (
            <>
              <h3 className="font-serif text-[clamp(26px,2.6vw,36px)] font-light">Combined agency packages</h3>
              <p className="mt-2 max-w-3xl text-[14px] leading-relaxed text-ivory/60">{BUNDLE_NOTE}</p>
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                {BUNDLES.map((b) => <BundleCard key={b.id} b={b} selected={q.mode === "bundle" && q.bundle === b.id} />)}
              </div>
            </>
          )}
        </div>

        {/* Pricing terms */}
        <details id="pricing-terms" className="group mt-14 border border-line bg-charcoal">
          <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 font-serif text-[22px] font-light [&::-webkit-details-marker]:hidden">
            Pricing terms
            <ChevronDown size={18} className="shrink-0 text-gold transition-transform duration-300 group-open:rotate-180" aria-hidden="true" />
          </summary>
          <ul className="grid gap-x-10 gap-y-2.5 px-6 pb-6 text-[14px] leading-relaxed text-ivory/70 md:grid-cols-2">
            {PRICING_TERMS.map((t) => <li key={t} className="flex items-start gap-2.5"><span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-gold" aria-hidden="true" />{t}</li>)}
          </ul>
          <p className="px-6 pb-6 text-[12px] text-ivory/45">Full details: <a href="terms.html" className="text-gold underline underline-offset-4">Terms of Service</a>. <a href="#contact" onClick={(e) => onAnchorClick(e, "#contact")} className="inline-flex items-center gap-1 text-gold">Ask a question <ArrowUpRight size={12} aria-hidden="true" /></a></p>
        </details>
      </div>
    </section>
  );
}
