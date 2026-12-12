// One shared quote selection for package cards, the custom builder and the enquiry form.
import { useSyncExternalStore } from "react";
import { BUNDLES, PACKAGE_BY_ID, calculate, usd } from "../data/pricing";

const EMPTY = { mode: "custom", bundle: null, web: null, ads: null, property: null, maintenance: false, addons: {}, interest: null };
let state = { ...EMPTY };
const listeners = new Set();
const emit = () => listeners.forEach((l) => l());

export const getQuote = () => state;
export function setQuote(patch) {
  state = { ...state, ...(typeof patch === "function" ? patch(state) : patch) };
  if (!state.web) state = { ...state, maintenance: false }; // no maintenance without a website
  emit();
}
export const resetQuote = () => { state = { ...EMPTY }; emit(); };
export function useQuote() {
  return useSyncExternalStore((l) => { listeners.add(l); return () => listeners.delete(l); }, getQuote, getQuote);
}

// Choosing a single package from a package card
export function choosePackage(id) {
  const p = PACKAGE_BY_ID[id];
  setQuote((s) => ({ mode: "custom", bundle: null, interest: null, [p.category]: id, maintenance: p.category === "web" ? s.maintenance : s.maintenance }));
}
export const chooseBundle = (id) => setQuote({ mode: "bundle", bundle: id, interest: null });

// Human-readable summary used by the builder and the enquiry form
export function summarise(s = state) {
  if (s.mode === "bundle" && s.bundle) {
    const b = BUNDLES.find((x) => x.id === s.bundle);
    const comps = b.components.map((id) => PACKAGE_BY_ID[id]);
    return {
      kind: "bundle",
      services: [...new Set(comps.map((p) => p.categoryName))].join(", "),
      packages: `${b.name} (combined package, fixed price ${usd(b.price)}) — includes ${comps.map((p) => `${p.categoryName} ${p.name}`).join(" + ")}`,
      addons: "None",
      maintenance: "Not included (website maintenance can be quoted separately)",
      total: `${usd(b.price)} fixed bundle price`,
      empty: false,
    };
  }
  const c = calculate(s);
  if (c.empty) {
    return { kind: "none", services: s.interest || "", packages: "", addons: "", maintenance: "", total: "", empty: true };
  }
  return {
    kind: "custom",
    services: c.services.join(", "),
    packages: c.lines.map((l) => `${l.label} (${usd(l.amount)})`).join("; "),
    addons: c.addonLines.length ? c.addonLines.map((l) => `${l.label} (${l.from ? "from " : ""}${usd(l.amount)})`).join("; ") : "None",
    maintenance: s.web ? (c.plan ? `${c.plan.name} — ${usd(c.plan.monthly)}/month` : "Declined") : "Not applicable (no website selected)",
    total: `${c.hasFrom ? "From " : ""}${usd(c.oneTime)} one-time` + (c.plan ? ` + ${usd(c.monthly)}/month maintenance (first month ${usd(c.firstMonth)})` : ""),
    empty: false,
  };
}
