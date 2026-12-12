// ============================================================
//  PACKAGES & PRICING — the single source of truth.
//  Every price on the site (package cards, comparison tables,
//  the custom builder, bundles and the enquiry form) is read
//  from this file. Change a number here and it changes everywhere.
//  All prices are in USD.
// ============================================================

export const usd = (n) => "$" + Number(n).toLocaleString("en-US");

// ---------- Website maintenance (monthly, optional) ----------
export const MAINTENANCE = {
  "launch-care": {
    id: "launch-care",
    name: "Launch Care",
    monthly: 25,
    updateTime: "Up to 30 minutes of minor content updates per month",
    includes: [
      "Basic website health checks",
      "Security and dependency checks where supported",
      "Backup or source-code snapshot",
      "Up to 30 minutes of minor content updates per month",
      "Broken-link checks",
      "Standard email support",
    ],
  },
  "growth-care": {
    id: "growth-care",
    name: "Growth Care",
    monthly: 50,
    includes: [
      "Everything in Launch Care",
      "Up to 1 hour of minor content updates per month",
      "Monthly website functionality checks",
      "Contact form and link testing",
      "Basic performance review",
      "Priority email support",
    ],
  },
  "premium-care": {
    id: "premium-care",
    name: "Premium Care",
    monthly: 100,
    includes: [
      "Everything in Growth Care",
      "Up to 2 hours of minor content updates per month",
      "Monthly performance and functionality review",
      "CMS and plugin update checks where applicable",
      "Backup verification",
      "Highest-priority support",
      "Monthly maintenance summary",
    ],
  },
};

export const MAINTENANCE_EXCLUSIONS = [
  "Hosting and domain charges",
  "Paid apps, plugins or third-party subscriptions",
  "Major redesigns",
  "New pages or major new features",
  "Unlimited content changes",
  "E-commerce product management unless specifically contracted",
  "Emergency support outside agreed support hours",
];
export const MAINTENANCE_NOTE =
  "Maintenance is optional and billed monthly, in advance. Unused monthly update time does not roll over. Additional work requires a separate quotation.";

// ---------- Service packages ----------
export const CATEGORIES = [
  {
    id: "web",
    name: "Website Design",
    service: "Website Design",
    packages: [
      {
        id: "web-launch", name: "Launch", price: 450, maintenance: "launch-care",
        forWho: "For a new business, product or campaign that needs one focused, professional page.",
        deliverables: [
          "One-page website",
          "Up to five content sections",
          "Custom visual layout",
          "Mobile-responsive design",
          "Contact form",
          "Basic SEO title and description",
          "Basic animation",
          "Two revision rounds",
          "Seven days of post-launch bug-fix support",
        ],
        compare: { Pages: "1 page (up to 5 sections)", Design: "Custom visual layout", Responsive: "Mobile-responsive", Motion: "Basic animation", SEO: "Basic title & description", Analytics: "—", "CMS / blog": "—", Revisions: "2 rounds", "Bug-fix support": "7 days" },
      },
      {
        id: "web-growth", name: "Growth", price: 950, maintenance: "growth-care", recommended: true,
        forWho: "For established businesses that need a complete multi-page website.",
        deliverables: [
          "Up to five website pages",
          "Custom visual design",
          "Responsive desktop, tablet and mobile layouts",
          "Navigation and contact form",
          "Smooth animations",
          "Basic on-page SEO",
          "Basic analytics installation where client access is available",
          "Three revision rounds",
          "Fourteen days of post-launch bug-fix support",
        ],
        compare: { Pages: "Up to 5 pages", Design: "Custom visual design", Responsive: "Desktop, tablet & mobile", Motion: "Smooth animations", SEO: "Basic on-page SEO", Analytics: "Basic, where access is available", "CMS / blog": "—", Revisions: "3 rounds", "Bug-fix support": "14 days" },
      },
      {
        id: "web-premium", name: "Premium", price: 1650, maintenance: "premium-care",
        forWho: "For brands that want a distinctive, highly polished site with advanced motion and a blog.",
        deliverables: [
          "Up to eight website pages",
          "Premium custom design",
          "Advanced motion and interactions",
          "Responsive layouts",
          "Contact forms",
          "One basic CMS/blog setup",
          "Enhanced on-page SEO",
          "Basic performance optimisation",
          "Four revision rounds",
          "Thirty days of post-launch bug-fix support",
        ],
        compare: { Pages: "Up to 8 pages", Design: "Premium custom design", Responsive: "Responsive layouts", Motion: "Advanced motion & interactions", SEO: "Enhanced on-page SEO", Analytics: "—", "CMS / blog": "One basic CMS/blog", Revisions: "4 rounds", "Bug-fix support": "30 days" },
      },
    ],
    notes: [
      "E-commerce is not included in these fixed packages.",
      "Hosting and domain charges are separate.",
      "Paid apps, integrations and third-party subscriptions are separate.",
      "Complex custom functionality requires a quotation.",
    ],
  },
  {
    id: "ads",
    name: "AI Advertisements",
    service: "AI Advertisements",
    packages: [
      {
        id: "ads-essential", name: "Essential", price: 175,
        forWho: "For a single product or offer that needs one short, polished ad.",
        deliverables: [
          "One video up to 15 seconds",
          "One creative concept",
          "Up to three AI-generated scenes",
          "Basic video editing",
          "Basic sound",
          "Logo integration",
          "One aspect ratio",
          "One revision round",
        ],
        compare: { Videos: "1 × up to 15 s", Concepts: "1 concept", "AI scenes": "Up to 3", Editing: "Basic", Sound: "Basic sound", "Aspect ratios": "1", Revisions: "1 round" },
      },
      {
        id: "ads-signature", name: "Signature", price: 325, recommended: true,
        forWho: "For brands that want a cinematic hero ad with music and two formats.",
        deliverables: [
          "One video up to 30 seconds",
          "One developed creative concept",
          "Up to six AI-generated scenes",
          "Cinematic editing",
          "Music and sound design",
          "Logo integration",
          "Two aspect ratios",
          "Two revision rounds",
        ],
        compare: { Videos: "1 × up to 30 s", Concepts: "1 developed concept", "AI scenes": "Up to 6", Editing: "Cinematic", Sound: "Music & sound design", "Aspect ratios": "2", Revisions: "2 rounds" },
      },
      {
        id: "ads-campaign", name: "Campaign", price: 750,
        forWho: "For launches and campaigns that need several variations to test and publish.",
        deliverables: [
          "Three separate videos",
          "Each video up to 20 seconds",
          "Three creative variations",
          "Up to twelve AI-generated scenes in total",
          "Advanced editing",
          "Music and sound design",
          "Logo integration",
          "Two aspect ratios",
          "Two revision rounds per campaign batch",
        ],
        compare: { Videos: "3 × up to 20 s", Concepts: "3 variations", "AI scenes": "Up to 12 in total", Editing: "Advanced", Sound: "Music & sound design", "Aspect ratios": "2", Revisions: "2 rounds per batch" },
      },
    ],
    notes: [
      "Advertising account management is not included.",
      "Paid media spend is not included.",
      "Sales, reach, bookings and ROAS are not guaranteed.",
      "The client must approve product claims and supplied brand information.",
    ],
  },
  {
    id: "property",
    name: "Property Cinematics",
    service: "Property Cinematics",
    packages: [
      {
        id: "prop-signature", name: "Signature", price: 300,
        forWho: "For a single villa, apartment or suite that needs one cinematic film.",
        deliverables: [
          "One 60-second property film",
          "Up to ten supplied property photographs",
          "AI-assisted photo animation",
          "Cinematic transitions",
          "Music and sound design",
          "Logo integration",
          "One export format",
          "Two revision rounds",
        ],
        compare: { "Main film": "1 × 60 s", "Social edits": "—", "Supplied photos": "Up to 10", Animation: "AI-assisted photo animation", Editing: "Cinematic transitions", Sound: "Music & sound design", "Export formats": "1", Revisions: "2 rounds" },
      },
      {
        id: "prop-showcase", name: "Showcase", price: 650, recommended: true,
        forWho: "For hotels and villas that want a main film plus short edits for social media.",
        deliverables: [
          "One 60-second property film",
          "Two additional 15-second social edits",
          "Up to twenty supplied property photographs",
          "AI-assisted animation",
          "Music and sound design",
          "Logo integration",
          "Two export formats",
          "Two revision rounds",
        ],
        compare: { "Main film": "1 × 60 s", "Social edits": "2 × 15 s", "Supplied photos": "Up to 20", Animation: "AI-assisted animation", Editing: "Cinematic", Sound: "Music & sound design", "Export formats": "2", Revisions: "2 rounds" },
      },
      {
        id: "prop-luxury", name: "Luxury Campaign", price: 1200,
        forWho: "For resorts and premium properties running a full promotional campaign.",
        deliverables: [
          "One 60–90-second property film",
          "Four additional 15-second promotional edits",
          "Up to thirty supplied property photographs",
          "AI-assisted animation",
          "Advanced cinematic editing",
          "Music and sound design",
          "Logo integration",
          "Three export formats",
          "Three revision rounds",
        ],
        compare: { "Main film": "1 × 60–90 s", "Social edits": "4 × 15 s", "Supplied photos": "Up to 30", Animation: "AI-assisted animation", Editing: "Advanced cinematic editing", Sound: "Music & sound design", "Export formats": "3", Revisions: "3 rounds" },
      },
    ],
    notes: [
      "Remote production only — the client provides photographs and footage.",
      "On-location filming is excluded.",
      "Drone filming is excluded.",
      "Genuine interactive 360-degree tours are custom quoted and require suitable panoramic source assets.",
    ],
  },
];

export const PACKAGE_BY_ID = Object.fromEntries(CATEGORIES.flatMap((c) => c.packages.map((p) => [p.id, { ...p, category: c.id, categoryName: c.name }])));
export const fromPrice = (catId) => Math.min(...CATEGORIES.find((c) => c.id === catId).packages.map((p) => p.price));

// ---------- Combined agency packages (fixed bundle prices) ----------
export const BUNDLES = [
  {
    id: "brand-launch", name: "Brand Launch", price: 575,
    forWho: "For new businesses that need a website and a launch ad together.",
    components: ["web-launch", "ads-essential"],
    extras: ["Website and advertisement branding integration", "Website revision allowance: two rounds", "Advertisement revision allowance: one round"],
  },
  {
    id: "business-growth", name: "Business Growth", price: 1150,
    forWho: "For growing businesses that want a full website and a cinematic ad.",
    components: ["web-growth", "ads-signature"],
    extras: ["Two agreed advertisement export formats", "Basic SEO setup", "Website revision allowance: three rounds", "Advertisement revision allowance: two rounds"],
  },
  {
    id: "hospitality-showcase", name: "Hospitality Showcase", price: 1450,
    forWho: "For hotels, villas and resorts that need a website and a property film.",
    components: ["web-growth", "prop-showcase"],
    extras: ["Two short property edits", "Consistent website and property-film branding", "Website revision allowance: three rounds", "Property-film revision allowance: two rounds"],
  },
  {
    id: "complete-brand", name: "Complete Brand Experience", price: 2750,
    forWho: "For premium brands that want website, ad campaign and property film in one scope.",
    components: ["web-premium", "ads-campaign", "prop-signature"],
    extras: ["Two additional short property edits, included in the agreed combined scope", "Enhanced brand presentation", "Website revision allowance: four rounds", "AI campaign revision allowance: two rounds per batch", "Property film revision allowance: two rounds"],
  },
].map((b) => ({ ...b, standalone: b.components.reduce((s, id) => s + PACKAGE_BY_ID[id].price, 0) }));

export const BUNDLE_NOTE =
  "Standalone values are the published single-package prices of the listed components. Bundle prices are fixed — no further discounts apply. Choose a bundle only when every included service matches your business requirements.";

// ---------- Custom builder add-ons ----------
// requires: the category that must be selected for the add-on to be available
export const ADDONS = [
  { id: "web-page", name: "Extra website page", price: 100, requires: ["web"], unit: "page" },
  { id: "web-revision", name: "Additional website revision round", price: 50, requires: ["web"], unit: "round" },
  { id: "ads-extra", name: "Extra 15-second AI advertisement", price: 100, requires: ["ads"], unit: "ad" },
  { id: "aspect", name: "Additional video aspect ratio", price: 30, requires: ["ads", "property"], unit: "ratio" },
  { id: "prop-edit", name: "Extra property short edit", price: 75, requires: ["property"], unit: "edit" },
  { id: "prop-revision", name: "Additional property revision round", price: 40, requires: ["property"], unit: "round" },
  { id: "rush", name: "Rush delivery", price: 75, from: true, requires: ["web", "ads", "property"], max: 1 },
];

// ---------- Pricing terms (plain English, not legal advice) ----------
export const PRICING_TERMS = [
  "All prices are displayed in USD.",
  "A 50% deposit is due before work begins.",
  "The remaining balance is due before final, unwatermarked delivery.",
  "Revisions are limited to each package's allowance. A revision is a change within the approved concept, not a completely new concept.",
  "Additional revisions are charged separately.",
  "Project timelines are confirmed after the client supplies assets, approvals and the deposit.",
  "Domain, hosting, paid plugins, apps, stock licences and other third-party expenses are excluded unless specified.",
  "Advertising spend is excluded.",
  "The client is responsible for approving supplied product claims and brand information.",
  "Final usage rights and source-file arrangements are defined in the individual project proposal.",
  "Monthly services, such as website maintenance, are paid in advance under a separate scope.",
  "No advertising results, bookings, sales or revenue are guaranteed.",
  "Applicable taxes and payment-processing charges are disclosed separately.",
];

export const ESTIMATE_DISCLAIMER =
  "This is an estimate based on our published prices, not an invoice or a final quotation. Your final quote is confirmed in writing after we review your requirements and assets. Rush delivery is priced from $75 and confirmed in the quote.";

// ---------- Calculation (used by the builder and tested) ----------
// selection = { web: id|null, ads: id|null, property: id|null, maintenance: bool, addons: { [id]: qty } }
export function calculate(selection) {
  const lines = [];
  const services = [];
  for (const cat of ["web", "ads", "property"]) {
    const id = selection[cat];
    if (id) {
      const p = PACKAGE_BY_ID[id];
      lines.push({ label: `${p.categoryName} — ${p.name}`, amount: p.price });
      services.push(p.categoryName);
    }
  }
  const selectedCats = ["web", "ads", "property"].filter((c) => selection[c]);
  const addonLines = [];
  for (const a of ADDONS) {
    const qty = Math.max(0, Math.floor(Number((selection.addons || {})[a.id]) || 0));
    if (!qty || !a.requires.some((r) => selectedCats.includes(r))) continue;
    const q = a.max ? Math.min(qty, a.max) : qty;
    addonLines.push({ id: a.id, label: q > 1 ? `${a.name} × ${q}` : a.name, amount: a.price * q, from: !!a.from });
  }
  const oneTime = lines.reduce((s, l) => s + l.amount, 0) + addonLines.reduce((s, l) => s + l.amount, 0);
  const plan = selection.web && selection.maintenance ? MAINTENANCE[PACKAGE_BY_ID[selection.web].maintenance] : null;
  const monthly = plan ? plan.monthly : 0;
  return {
    lines, addonLines, services, plan, oneTime, monthly,
    firstMonth: oneTime + monthly,
    hasFrom: addonLines.some((l) => l.from),
    empty: lines.length === 0,
  };
}
