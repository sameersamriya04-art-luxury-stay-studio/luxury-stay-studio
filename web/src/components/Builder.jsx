import { ArrowUpRight, Check, Minus, Plus, RotateCcw } from "lucide-react";
import { ADDONS, CATEGORIES, ESTIMATE_DISCLAIMER, MAINTENANCE, MAINTENANCE_EXCLUSIONS, PACKAGE_BY_ID, calculate, usd } from "../data/pricing";
import { resetQuote, setQuote, useQuote } from "../lib/quote";
import { onAnchorClick } from "./Header";

const STEP = { web: "A", ads: "B", property: "C" };

function Choice({ name, value, checked, onChange, title, price, sub }) {
  return (
    <label className={`relative flex min-h-[64px] cursor-pointer items-center justify-between gap-3 border px-4 py-3 transition-colors duration-300 focus-within:outline focus-within:outline-1 focus-within:outline-gold ${checked ? "border-gold bg-gold/10" : "border-line hover:border-gold/50"}`}>
      <input type="radio" name={name} value={value} checked={checked} onChange={onChange} className="sr-only" />
      <span className="flex items-center gap-3">
        <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border ${checked ? "border-gold bg-gold" : "border-ivory/40"}`} aria-hidden="true">
          {checked && <Check size={12} className="text-ink" />}
        </span>
        <span>
          <span className="block text-[15px] text-ivory">{title}</span>
          {sub && <span className="block text-[12px] text-ivory/50">{sub}</span>}
        </span>
      </span>
      <span className={`font-serif text-[20px] ${checked ? "text-gold" : "text-ivory/70"}`}>{price}</span>
    </label>
  );
}

export default function Builder() {
  const q = useQuote();
  const sel = q.mode === "custom" ? q : { ...q, web: null, ads: null, property: null, maintenance: false, addons: {} };
  const c = calculate(sel);
  const selectedCats = ["web", "ads", "property"].filter((k) => sel[k]);
  const plan = sel.web ? MAINTENANCE[PACKAGE_BY_ID[sel.web].maintenance] : null;

  const pick = (cat, id) => setQuote((s) => ({ mode: "custom", bundle: null, interest: null, [cat]: id || null, ...(s.mode === "bundle" ? { addons: {} } : {}) }));
  const setQty = (id, qty) => setQuote((s) => ({ mode: "custom", bundle: null, addons: { ...(s.mode === "custom" ? s.addons : {}), [id]: Math.max(0, qty) } }));

  return (
    <section id="builder" className="bg-charcoal py-[16vh]" aria-labelledby="builder-title">
      <div className="container-lux">
        <p className="eyebrow mb-6 flex items-center gap-4"><span className="h-px w-10 bg-gold" aria-hidden="true" />Custom Package Builder</p>
        <h2 id="builder-title" className="display text-[clamp(40px,5.6vw,84px)]">Build your <em className="text-gold">custom package.</em></h2>
        <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ivory/60">Select one or more services and any add-ons. Your estimate updates instantly, using the same prices shown on the package cards.</p>
        {q.mode === "bundle" && (
          <p className="mt-6 max-w-2xl border-l-2 border-gold bg-ink px-5 py-4 text-[14px] text-ivory/75" role="status">
            You have chosen a fixed combined package. Its fixed price is shown in the enquiry form. Selecting anything below switches to a custom package instead.
          </p>
        )}

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-7">
            {CATEGORIES.map((cat) => (
              <fieldset key={cat.id}>
                <legend className="mb-4 flex items-baseline gap-3">
                  <span className="font-serif text-xl italic text-gold">{STEP[cat.id]}</span>
                  <span className="font-serif text-[clamp(22px,2vw,28px)] font-light">{cat.name}</span>
                </legend>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Choice name={`b-${cat.id}`} value="" checked={!sel[cat.id]} onChange={() => pick(cat.id, null)} title="None" price={usd(0)} />
                  {cat.packages.map((p) => (
                    <Choice key={p.id} name={`b-${cat.id}`} value={p.id} checked={sel[cat.id] === p.id} onChange={() => pick(cat.id, p.id)} title={p.name} price={usd(p.price)} sub={p.deliverables[0]} />
                  ))}
                </div>

                {/* Maintenance appears only when a website package is selected */}
                {cat.id === "web" && plan && (
                  <div className="mt-4 border border-gold/40 bg-ink p-5" id="builder-maintenance">
                    <p className="text-[11px] uppercase tracking-wide2 text-gold">Website maintenance for {PACKAGE_BY_ID[sel.web].name} — optional, monthly</p>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Website maintenance">
                      <Choice name="b-maint" value="yes" checked={sel.maintenance} onChange={() => setQuote({ mode: "custom", maintenance: true })} title={`Add ${plan.name}`} price={`${usd(plan.monthly)}/mo`} sub="Billed monthly in advance" />
                      <Choice name="b-maint" value="no" checked={!sel.maintenance} onChange={() => setQuote({ mode: "custom", maintenance: false })} title="No maintenance" price={usd(0)} sub="You can add it later" />
                    </div>
                    <details className="mt-3 text-[13px] text-ivory/65">
                      <summary className="cursor-pointer py-1 text-gold">What {plan.name} includes and excludes</summary>
                      <ul className="mt-2 space-y-1">{plan.includes.map((i) => <li key={i}>✓ {i}</li>)}</ul>
                      <p className="mt-3 text-ivory/50">Not included: {MAINTENANCE_EXCLUSIONS.join("; ")}. Unused update time does not roll over.</p>
                    </details>
                  </div>
                )}
              </fieldset>
            ))}

            <fieldset>
              <legend className="mb-4 flex items-baseline gap-3">
                <span className="font-serif text-xl italic text-gold">D</span>
                <span className="font-serif text-[clamp(22px,2vw,28px)] font-light">Optional add-ons</span>
              </legend>
              <ul className="divide-y divide-line border border-line">
                {ADDONS.map((a) => {
                  const available = a.requires.some((r) => selectedCats.includes(r));
                  const qty = available ? Math.max(0, Number(sel.addons[a.id]) || 0) : 0;
                  const max = a.max || 20;
                  const need = a.requires.map((r) => CATEGORIES.find((x) => x.id === r).name.toLowerCase()).join(" or ");
                  return (
                    <li key={a.id} className={`flex flex-wrap items-center justify-between gap-3 px-4 py-3 ${available ? "" : "opacity-45"}`}>
                      <div>
                        <p className="text-[15px] text-ivory">{a.name}</p>
                        <p className="text-[12px] text-ivory/50">{a.from ? "From " : ""}{usd(a.price)}{a.unit ? ` per ${a.unit}` : ""}{available ? "" : ` · Select ${need} first`}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button type="button" onClick={() => setQty(a.id, qty - 1)} disabled={!available || qty === 0} className="grid h-10 w-10 place-items-center border border-line text-ivory disabled:opacity-30" aria-label={`Remove one ${a.name}`}><Minus size={14} /></button>
                        <span className="w-8 text-center font-serif text-xl" aria-live="polite" aria-label={`${a.name} quantity`}>{qty}</span>
                        <button type="button" onClick={() => setQty(a.id, Math.min(max, qty + 1))} disabled={!available || qty >= max} className="grid h-10 w-10 place-items-center border border-line text-ivory disabled:opacity-30" aria-label={`Add one ${a.name}`}><Plus size={14} /></button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </fieldset>
          </div>

          {/* Live estimate */}
          <aside className="lg:col-span-5" aria-label="Your estimate">
            <div className="border border-gold/50 bg-ink p-7 lg:sticky lg:top-[100px]" id="builder-summary">
              <p className="eyebrow">Your estimate</p>
              {c.empty ? (
                <p className="mt-4 text-[15px] text-ivory/60">Select at least one service to see your estimate.</p>
              ) : (
                <div aria-live="polite">
                  <ul className="mt-4 space-y-2 text-[14px]">
                    {c.lines.map((l) => <li key={l.label} className="flex justify-between gap-4"><span className="text-ivory/80">{l.label}</span><span>{usd(l.amount)}</span></li>)}
                  </ul>
                  {c.addonLines.length > 0 && (
                    <>
                      <p className="mt-4 text-[11px] uppercase tracking-wide2 text-ivory/50">Add-ons</p>
                      <ul className="mt-2 space-y-2 text-[14px]">
                        {c.addonLines.map((l) => <li key={l.id} className="flex justify-between gap-4"><span className="text-ivory/80">{l.label}</span><span>{l.from ? "from " : ""}{usd(l.amount)}</span></li>)}
                      </ul>
                    </>
                  )}
                  <div className="mt-5 space-y-2 border-t border-line pt-4 text-[14px]">
                    <p className="flex justify-between gap-4"><span className="text-ivory/70">One-time project total</span><span className="font-serif text-[26px] text-gold" data-testid="one-time">{c.hasFrom ? "from " : ""}{usd(c.oneTime)}</span></p>
                    {sel.web && (
                      <p className="flex justify-between gap-4"><span className="text-ivory/70">Monthly maintenance</span><span data-testid="monthly">{c.plan ? `${usd(c.monthly)}/month (${c.plan.name})` : "Declined"}</span></p>
                    )}
                    {c.plan && (
                      <>
                        <p className="flex justify-between gap-4"><span className="text-ivory/70">First-month total</span><span className="font-serif text-[20px]" data-testid="first-month">{c.hasFrom ? "from " : ""}{usd(c.firstMonth)}</span></p>
                        <p className="flex justify-between gap-4"><span className="text-ivory/70">Then, ongoing</span><span data-testid="ongoing">{usd(c.monthly)}/month</span></p>
                      </>
                    )}
                  </div>
                </div>
              )}
              <p className="mt-5 text-[12px] leading-relaxed text-ivory/45">{ESTIMATE_DISCLAIMER}</p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <a href="#enquire" onClick={(e) => { if (q.mode !== "custom") setQuote({ mode: "custom", bundle: null }); onAnchorClick(e, "#enquire"); }} className={`btn btn-gold flex-1 ${c.empty ? "pointer-events-none opacity-40" : ""}`} aria-disabled={c.empty} tabIndex={c.empty ? -1 : 0}>
                  Request Quotation <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <button type="button" onClick={resetQuote} className="btn btn-ghost"><RotateCcw size={14} aria-hidden="true" /> Reset</button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
