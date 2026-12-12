import { useRef, useState } from "react";
import { Copy, Mail, MessageCircle, SlidersHorizontal } from "lucide-react";
import { BUDGETS, EMAIL, whatsappLink } from "../data/content";
import { summarise, useQuote } from "../lib/quote";
import { onAnchorClick } from "./Header";

const EMPTY = { name: "", email: "", company: "", country: "", website: "", industry: "", budget: "", deadline: "", message: "", reference: "" };

// Free, serverless enquiry form: prepares an email draft (or a WhatsApp message)
// in the visitor's own app. Nothing is sent until they press Send there.
// The selected packages come from the shared quote (package cards / builder).
export default function ContactForm() {
  const quote = useQuote();
  const sum = summarise(quote);
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ kind: "info", text: "This prepares a pre-filled email to " + EMAIL + " in your email app. Your enquiry is only sent when you press Send there." });
  const [fallback, setFallback] = useState(null);
  const [copied, setCopied] = useState(false);
  const formRef = useRef(null);

  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.value }));
  const today = new Date().toISOString().slice(0, 10);

  const build = () => {
    const v = Object.fromEntries(Object.entries(values).map(([k, x]) => [k, String(x).trim()]));
    const line = (label, val) => label + ": " + (val || "Not specified") + "\n";
    const subject = "Project enquiry — " + (sum.empty ? (sum.services || "General enquiry") : sum.kind === "bundle" ? sum.packages.split(" (")[0] : sum.services) + (v.company ? " — " + v.company : "");
    const body =
      line("Full name", v.name) +
      line("Business email", v.email) +
      line("Company", v.company) +
      line("Country", v.country) +
      line("Website", v.website) +
      line("Industry", v.industry) +
      "\n" +
      line("Selected services", sum.services) +
      line("Selected packages", sum.packages) +
      line("Selected add-ons", sum.addons) +
      line("Website maintenance", sum.maintenance) +
      line("Estimated package total", sum.total ? sum.total + " (estimate, not a final quote)" : "") +
      "\n" +
      line("Budget range", v.budget) +
      line("Project deadline", v.deadline) +
      line("Reference links", v.reference) +
      "\nProject description and custom requirements:\n" + v.message + "\n";
    return { subject, body, mailto: "mailto:" + EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body) };
  };

  const validate = () => {
    const e = {};
    if (!values.name.trim()) e.name = true;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) e.email = true;
    if (!values.message.trim()) e.message = true;
    if (values.website.trim() && !/^(https?:\/\/)?[^\s.]+\.[^\s]{2,}/i.test(values.website.trim())) e.website = true;
    setErrors(e);
    if (Object.keys(e).length) {
      const names = [e.name && "your full name", e.email && "a valid business email", e.message && "a project description", e.website && "a valid website address (or leave it empty)"].filter(Boolean);
      setStatus({ kind: "error", text: "Please add " + names.join(", ") + "." });
      const first = formRef.current.querySelector(`[name="${Object.keys(e)[0]}"]`);
      first && first.focus();
      return false;
    }
    return true;
  };

  const onSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    const { subject, body, mailto } = build();
    let opened = false;
    const mark = () => { opened = true; };
    window.addEventListener("blur", mark, { once: true });
    document.addEventListener("visibilitychange", mark, { once: true });
    window.addEventListener("pagehide", mark, { once: true });
    window.location.href = mailto;
    setStatus({ kind: "info", text: "Opening your email app…" });
    setTimeout(() => {
      window.removeEventListener("blur", mark);
      document.removeEventListener("visibilitychange", mark);
      window.removeEventListener("pagehide", mark);
      if (opened) {
        setStatus({ kind: "success", text: "Your email draft is ready. Please review it and press Send in your email app — your enquiry has not been sent until you do.", manual: { subject, body, mailto } });
        setFallback(null);
      } else {
        setStatus({ kind: "error", text: "We couldn't open an email app on this device. Your enquiry has not been sent — copy it below, or send it on WhatsApp." });
        setFallback({ subject, body, mailto });
      }
    }, 1800);
  };

  const sendWhatsApp = () => {
    if (!validate()) return;
    const { subject, body } = build();
    window.open(whatsappLink(subject + "\n\n" + body), "_blank", "noopener");
    setStatus({ kind: "success", text: "WhatsApp is opening with your message. Your enquiry is only sent when you press Send in WhatsApp." });
  };

  const copy = async () => {
    const text = "To: " + EMAIL + "\nSubject: " + fallback.subject + "\n\n" + fallback.body;
    try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2200); }
    catch (e) { const t = formRef.current.querySelector("#cf-prepared"); t && t.select(); }
  };

  const field = (k) => `lux-field ${errors[k] ? "has-error" : ""}`;
  const color = { info: "text-ivory/50", error: "text-[#e3a090]", success: "text-gold" }[status.kind];
  const ro = (id, label, value, placeholder) => (
    <div className="lux-field">
      <label htmlFor={id}>{label}</label>
      <input id={id} name={id} type="text" readOnly value={value} placeholder={placeholder} className="!text-[15px] !text-ivory/85" />
    </div>
  );

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-7 sm:grid-cols-2" aria-label="Project enquiry">
      <div className={field("name")}>
        <label htmlFor="cf-name">Full name *</label>
        <input id="cf-name" name="name" type="text" autoComplete="name" enterKeyHint="next" value={values.name} onChange={set("name")} required />
      </div>
      <div className={field("email")}>
        <label htmlFor="cf-email">Business email *</label>
        <input id="cf-email" name="email" type="email" inputMode="email" autoComplete="email" enterKeyHint="next" value={values.email} onChange={set("email")} required />
      </div>
      <div className="lux-field">
        <label htmlFor="cf-company">Company name</label>
        <input id="cf-company" name="company" type="text" autoComplete="organization" value={values.company} onChange={set("company")} />
      </div>
      <div className="lux-field">
        <label htmlFor="cf-country">Country</label>
        <input id="cf-country" name="country" type="text" autoComplete="country-name" value={values.country} onChange={set("country")} />
      </div>
      <div className={field("website")}>
        <label htmlFor="cf-website">Website</label>
        <input id="cf-website" name="website" type="url" inputMode="url" placeholder="https://" value={values.website} onChange={set("website")} />
      </div>
      <div className="lux-field">
        <label htmlFor="cf-industry">Industry</label>
        <input id="cf-industry" name="industry" type="text" placeholder="e.g. hospitality, fashion, real estate" value={values.industry} onChange={set("industry")} />
      </div>

      {/* Selection from the package cards / custom builder */}
      <div className="border border-line bg-charcoal p-5 sm:col-span-2" id="cf-selection">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-[11px] uppercase tracking-wide2 text-gold">Your selection</p>
          <a href="#builder" onClick={(e) => onAnchorClick(e, "#builder")} className="inline-flex min-h-[40px] items-center gap-2 text-[11px] uppercase tracking-wide2 text-ivory/70 hover:text-gold">
            <SlidersHorizontal size={13} aria-hidden="true" /> {sum.empty ? "Build a package" : "Change selection"}
          </a>
        </div>
        {sum.empty && !sum.services ? (
          <p className="mt-3 text-[14px] text-ivory/55">No package selected yet. Choose a package or build a custom one above — or just describe your project below.</p>
        ) : (
          <div className="mt-4 grid gap-6 sm:grid-cols-2">
            {ro("cf-services", "Selected services", sum.services)}
            {ro("cf-packages", "Selected package names", sum.packages, "—")}
            {ro("cf-addons", "Selected add-ons", sum.addons, "—")}
            {ro("cf-maintenance", "Website maintenance", sum.maintenance, "—")}
            <div className="sm:col-span-2">{ro("cf-total", "Estimated package total (not a final quote)", sum.total, "—")}</div>
          </div>
        )}
      </div>

      <div className="lux-field">
        <label htmlFor="cf-budget">Budget range (USD)</label>
        <select id="cf-budget" name="budget" value={values.budget} onChange={set("budget")}>
          <option value="">Select a range</option>
          {BUDGETS.map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>
      <div className="lux-field">
        <label htmlFor="cf-deadline">Project deadline</label>
        <input id="cf-deadline" name="deadline" type="date" min={today} value={values.deadline} onChange={set("deadline")} />
      </div>
      <div className={`${field("message")} sm:col-span-2`}>
        <label htmlFor="cf-message">Project description and custom requirements *</label>
        <textarea id="cf-message" name="message" rows={4} placeholder="Your goals, the assets you have (photos, footage, brand files) and anything custom you need." value={values.message} onChange={set("message")} required />
      </div>
      <div className="lux-field sm:col-span-2">
        <label htmlFor="cf-reference">Reference links</label>
        <input id="cf-reference" name="reference" type="text" placeholder="Sites, ads or films you like (optional)" value={values.reference} onChange={set("reference")} />
      </div>
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row">
        <button type="submit" className="btn btn-gold w-full sm:w-auto"><Mail size={15} aria-hidden="true" /> Prepare Enquiry Email</button>
        <button type="button" onClick={sendWhatsApp} className="btn btn-ghost w-full sm:w-auto"><MessageCircle size={15} aria-hidden="true" /> Send via WhatsApp</button>
      </div>
      <p className={`-mt-2 text-[13px] leading-relaxed sm:col-span-2 ${color}`} role="status" aria-live="polite">
        {status.text}{" "}
        {status.manual && (
          <button type="button" className="text-gold underline underline-offset-4" onClick={() => { setFallback(status.manual); setStatus({ ...status, manual: null }); }}>
            Email app didn't open? Copy the enquiry instead
          </button>
        )}
      </p>
      <p className="-mt-4 text-[12px] text-ivory/40 sm:col-span-2">
        By sending an enquiry you agree to our <a href="privacy.html" className="text-gold/80 underline underline-offset-4">Privacy Policy</a>. Estimates are not invoices. * Required.
      </p>
      {fallback && (
        <div className="border border-gold/40 bg-charcoal p-5 text-[14px] text-ivory/70 sm:col-span-2">
          <p className="eyebrow mb-2">Email app didn't open?</p>
          <p>Copy your enquiry and email it to <a className="text-gold" href={"mailto:" + EMAIL}>{EMAIL}</a> from any account.</p>
          <label htmlFor="cf-prepared" className="mt-4 block text-[11px] uppercase tracking-wide2 text-ivory/50">Your prepared enquiry</label>
          <textarea id="cf-prepared" readOnly rows={12} className="mt-2 w-full border border-line bg-ink p-3 text-[14px] leading-relaxed text-ivory" value={"To: " + EMAIL + "\nSubject: " + fallback.subject + "\n\n" + fallback.body} />
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" onClick={copy} className="btn btn-gold min-h-[44px] px-5"><Copy size={14} aria-hidden="true" /> {copied ? "Copied ✓" : "Copy enquiry"}</button>
            <a href={fallback.mailto} className="btn btn-ghost min-h-[44px] px-5">Try email app again</a>
          </div>
        </div>
      )}
    </form>
  );
}
