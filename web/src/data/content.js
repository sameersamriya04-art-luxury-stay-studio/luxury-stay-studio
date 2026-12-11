// ============================================================
//  SITE SETTINGS — edit these values to update the whole site
// ============================================================
export const SITE_URL = "https://sameersamriya04-art-luxury-stay-studio.github.io/luxury-stay-studio/";
export const EMAIL = "lss.propertymedia@gmail.com";

// WhatsApp: country code + number, digits only.
export const WHATSAPP_NUMBER = "916367142927";
export const WHATSAPP_DISPLAY = "+91 63671 42927";
export const WHATSAPP_MESSAGE = "Hello Luxury Stay Studio, I'd like to discuss a project.";
export const whatsappLink = (text = WHATSAPP_MESSAGE) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

// Instagram: add your handle WITHOUT the @ (e.g. "luxurystaystudio").
// Leave empty ("") and the Instagram link stays hidden.
export const INSTAGRAM_HANDLE = "";

export const PDF = { href: "assets/docs/Luxury_Stay_Studio_Portfolio.pdf", label: "7 pages · 3.4 MB" };

export const BRAND = {
  name: "Luxury Stay Studio",
  short: "LSS",
  descriptor: "AI Creative & Digital Agency",
  tagline: "We Create. We Design. We Elevate Brands.",
};

export const FOOTER_NAV = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export const NAV = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#process", label: "Process" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

// Responsive image helper: every image exists as -960.webp and -1920.webp
export const img = (name) => ({
  src: `assets/images/web/${name}-1920.webp`,
  srcSet: `assets/images/web/${name}-960.webp 960w, assets/images/web/${name}-1920.webp 1920w`,
});

export const PROJECTS = [
  {
    id: "art-of-escape",
    num: "01",
    title: "The Art of Escape",
    category: "Luxury Hospitality Concept Film",
    location: "Concept setting — not a real property",
    production: "AI-assisted",
    runtime: "0:41",
    video: "assets/video/the-art-of-escape.mp4",
    preview: "assets/video/preview-the-art-of-escape.mp4", // 10s silent loop shown inside the card
    poster: "assets/images/art-of-escape-poster.jpg",
    image: "aoe-terrace",
    alt: "Infinity pool terrace overlooking the sea at golden hour — still from The Art of Escape",
    description:
      "A conceptual visual exploration of elevated tropical hospitality, combining atmospheric imagery, cinematic pacing and immersive destination-inspired storytelling.",
  },
  {
    id: "villa-in-motion",
    num: "02",
    title: "Villa in Motion",
    category: "Luxury Villa Concept Film",
    location: "Concept setting — not a real property",
    production: "AI-assisted",
    runtime: "0:51",
    video: "assets/video/Villa_In_Motion_LSS_1080p24.mp4",
    preview: "assets/video/preview-villa-in-motion.mp4", // 10s silent loop shown inside the card
    poster: "assets/images/villa-in-motion-poster.jpg",
    image: "vim-sunset",
    alt: "Tropical stone and timber villa with an infinity pool at dusk — still from Villa in Motion",
    description:
      "A cinematic exploration of tropical villa living, featuring architectural reveals, sophisticated interiors, infinity-pool details and atmospheric outdoor spaces.",
  },
];

// ============================================================
//  THREE DIVISIONS
//  Remote-first: LSS works from supplied photos, footage, brand assets
//  and briefs. It does not film on location or fly drones.
// ============================================================
export const DIVISIONS = [
  {
    id: "ai-ads",
    num: "01",
    title: "AI Advertisement Production",
    short: "AI Advertisements",
    lead: "Premium product advertisements and cinematic AI-generated commercial visuals that make a brand impossible to scroll past.",
    items: ["AI-generated product advertisements", "Cinematic brand commercials", "AI promotional campaigns", "Social media video advertisements", "Creative advertising concepts"],
    from: "$150",
    image: "aoe-firepit",
    alt: "Warm sunset lounge with a fire pit — AI-generated visual from an LSS concept film",
    caption: "AI-generated visual",
  },
  {
    id: "web",
    num: "02",
    title: "Website Design & Development",
    short: "Website Design",
    lead: "Modern, interactive and premium website experiences — designed for desktop and mobile, built to turn visitors into enquiries.",
    items: ["Premium business websites", "Modern landing pages", "Interactive 3D websites", "E-commerce websites", "Website redesign and development"],
    from: "$500",
    image: "web-mockup",
    alt: "The Luxury Stay Studio website shown on a laptop and a phone — designed and built by LSS",
    caption: "LSS website on desktop and mobile",
  },
  {
    id: "property",
    num: "03",
    title: "Property Cinematics",
    short: "Property Cinematics",
    lead: "Cinematic films of luxury villas, hotels and resorts — produced remotely from the property photos and footage you provide.",
    items: ["Luxury villa films", "Boutique hotel promotional videos", "Resort cinematic advertisements", "AI photo-to-video production", "Hospitality promotional campaigns"],
    from: "$300",
    image: "vim-sunset",
    alt: "Tropical villa with an infinity pool at dusk — still from Villa in Motion",
    caption: "Villa in Motion · AI-assisted concept",
  },
];

// Portfolio. category must be one of the DIVISIONS "short" names.
export const WORK = [
  {
    id: "villa-in-motion",
    kind: "film",
    project: 1, // index into PROJECTS (opens the film player)
    title: "Villa in Motion",
    category: "Property Cinematics",
    type: "AI-assisted concept film · 0:51",
    image: "vim-sunset",
    preview: "assets/video/preview-villa-in-motion.mp4",
    alt: "Tropical stone and timber villa with an infinity pool at dusk — still from Villa in Motion",
    label: "AI-assisted concept — not commissioned client work",
  },
  {
    id: "art-of-escape",
    kind: "film",
    project: 0,
    title: "The Art of Escape",
    category: "Property Cinematics",
    type: "AI-assisted concept film · 0:41",
    image: "aoe-terrace",
    preview: "assets/video/preview-the-art-of-escape.mp4",
    alt: "Infinity pool terrace overlooking the sea at golden hour — still from The Art of Escape",
    label: "AI-assisted concept — not commissioned client work",
  },
  {
    id: "lss-website",
    kind: "site",
    href: "#home",
    title: "Luxury Stay Studio Website",
    category: "Website Design",
    type: "Studio website · React, Three.js, GSAP",
    image: "work-lss-site",
    alt: "The Luxury Stay Studio website: 3D hero with a cliffside villa and gold architectural frames",
    label: "Self-initiated studio project — the site you are on",
  },
];

// Case studies: honest summaries of self-initiated work (no client results claimed)
export const CASES = [
  {
    title: "Villa in Motion",
    division: "Property Cinematics",
    image: "vim-courtyard",
    alt: "Stone and timber courtyard with a tropical pool — still from Villa in Motion",
    brief: "A self-initiated concept: show how a tropical villa can be presented as a short, emotional film rather than a photo gallery.",
    approach: "AI-assisted visuals and photo-to-video animation, cinematic editing, music and sound design, then a scroll-driven web walkthrough built from the same footage.",
    delivered: "A 51-second 16:9 film, a 10-second silent preview loop and the interactive walkthrough on this site.",
    label: "AI-assisted concept — not a real property, not client work",
  },
  {
    title: "Luxury Stay Studio Website",
    division: "Website Design",
    image: "work-lss-site",
    alt: "The Luxury Stay Studio website hero",
    brief: "Design and build the studio's own international website: premium, cinematic and fast on phones.",
    approach: "React and Vite, a Three.js hero scene, GSAP scroll storytelling, responsive images and fallbacks for low-power devices and reduced motion.",
    delivered: "The responsive site you are on, with film players, an interactive globe, a portfolio PDF and an email/WhatsApp enquiry flow.",
    label: "Self-initiated studio project",
  },
];

export const WHY = [
  { title: "International remote collaboration", text: "Briefs, reviews and delivery happen by email, WhatsApp and video call — for clients in any time zone, from the UAE to the USA." },
  { title: "Creative direction", text: "Every project starts with a clear idea: the story, the mood and how your brand should feel." },
  { title: "AI-assisted workflows", text: "AI speeds up concepts, visuals and animation. We are open about it and never present AI-generated imagery as recorded footage." },
  { title: "Premium design", text: "Typography, editing, sound and code are finished with care and checked on desktop, tablet and mobile." },
  { title: "Direct client communication", text: "You talk directly with the studio — no account managers, no hand-offs, no lost details." },
  { title: "Transparent starting prices", text: "Published starting points and a written quote before any work begins." },
];

// Our creative process (includes the property production breakdown)
export const PROCESS = [
  { title: "Discover", text: "Understand your business, audience and objectives — and review the assets you already have." },
  { title: "Strategy", text: "Develop the creative direction and project plan: concept, structure, deliverables and timeline." },
  { title: "Create", text: "Produce your advertisement, website or cinematic content, with AI-assisted elements clearly disclosed." },
  { title: "Deliver", text: "Review, refine and deliver the final project in the formats agreed in your quote." },
];

export const PRICING = [
  {
    id: "ai-ads",
    name: "AI Advertisement Production",
    sub: "Product or brand advertisement",
    from: "$150",
    note: "Starting price",
    items: ["AI-generated commercial concept", "Product or brand promotional video", "Formats for social media", "Music and sound design"],
  },
  {
    id: "property",
    name: "Property Cinematics",
    sub: "Signature Property Film",
    from: "$300",
    note: "Starting price",
    featured: true,
    items: [
      "One cinematic 60-second property film",
      "AI-assisted animation using supplied property photographs",
      "Cinematic editing, music and sound design",
      "Logo integration",
      "Two revision rounds",
      "One primary video format",
    ],
  },
  {
    id: "web",
    name: "Website Design",
    sub: "Business website or landing page",
    from: "$500",
    note: "Starting price",
    items: ["Premium business website or landing page", "Responsive design for phones and desktops", "Interactive 3D and e-commerce quoted by scope", "Enquiry and contact integration"],
  },
];

export const CUSTOM_PLANS = [
  { name: "Multiple Services", text: "Advertising, web and film combined into one project — for a launch, rebrand or season.", service: "Multiple Services" },
  { name: "Multi-video & Hospitality Campaigns", text: "Several films for a portfolio of properties, or monthly content for hotels, resorts and property managers.", service: "Property Cinematics" },
  { name: "Something Else", text: "A custom idea that doesn't fit a box — tell us what you have in mind.", service: "Other" },
];

export const FAQ = [
  { q: "What services does LSS provide?", a: "Three divisions: AI advertisement production (product ads, brand commercials, campaigns and social video ads), website design and development (business websites, landing pages, interactive 3D sites, e-commerce and redesigns), and property cinematics (films for villas, boutique hotels and resorts). You can combine them in one project." },
  { q: "Do you work with international clients?", a: "Yes. We are remote-first and work with clients internationally — including the UAE, UK, USA, Indonesia, Greece, the Maldives, France, Italy and Spain. Briefs, reviews and delivery happen by email, WhatsApp and video call, and prices are quoted in USD." },
  { q: "How does AI advertisement production work?", a: "You share your product or brand, your goals and any assets such as product photos and logos. We develop a concept and script, create the visuals with AI-assisted tools, then edit them with music and sound into a finished ad for the formats you need. AI-generated content is always disclosed." },
  { q: "Can you design custom business websites?", a: "Yes. We design and build custom websites — from focused landing pages to full business websites, interactive 3D experiences and e-commerce — responsive on desktop, tablet and mobile. Hosting and domain costs are not included unless your quote says so." },
  { q: "Do you offer remote property cinematics?", a: "Yes. Property films are produced remotely from the photographs and footage you provide, using AI-assisted animation, editing, music and sound design. On-location filming and drone capture are not part of our current services, but we can edit drone footage you already have." },
  { q: "What do clients need to provide?", a: "Your goals and deadline, plus the relevant assets: high-resolution property or product photographs, any existing footage, your logo and brand guidelines, and for websites your content and any reference sites you like. After reviewing them we tell you if anything is missing." },
  { q: "How long does a project take?", a: "It depends on the scope and how complete the assets are. We confirm a delivery date in your written quote before work begins, and you can tell us your deadline in the enquiry form." },
  { q: "How many revisions are included?", a: "The Signature Property Film includes two revision rounds. For other projects the number of revision rounds is stated in your quote." },
  { q: "How can clients start a project?", a: "Send an enquiry with the form below, by email or on WhatsApp. We reply with questions or a written quote covering scope, price, timeline and payment terms, and work starts once the quote is accepted and the deposit is paid." },
];

export const SERVICE_OPTIONS = ["AI Advertisements", "Website Design", "Property Cinematics", "Multiple Services", "Other"];
export const BUDGETS = ["Under $300", "$300–$750", "$750–$1,500", "$1,500–$3,000", "$3,000–$5,000", "$5,000+", "Not sure yet"];
export const DURATIONS = ["15 seconds", "30 seconds", "60 seconds", "90 seconds", "Longer / not sure"];

// Focus markets (where we want to work) — not a list of past clients.
export const MARKETS = [
  { name: "United Arab Emirates", short: "UAE", lat: 24.2, lon: 54.4 },
  { name: "Indonesia", short: "Indonesia", lat: -2.5, lon: 117.5 },
  { name: "Greece", short: "Greece", lat: 39.1, lon: 22.4 },
  { name: "Spain", short: "Spain", lat: 40.2, lon: -3.7 },
  { name: "Maldives", short: "Maldives", lat: 3.2, lon: 73.2 },
  { name: "France", short: "France", lat: 46.5, lon: 2.4 },
  { name: "Italy", short: "Italy", lat: 42.8, lon: 12.6 },
  { name: "United Kingdom", short: "UK", lat: 53.5, lon: -1.8 },
  { name: "United States", short: "USA", lat: 39.5, lon: -98.4 },
];
