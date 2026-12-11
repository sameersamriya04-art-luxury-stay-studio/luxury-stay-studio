// ============================================================
//  SITE SETTINGS — edit these values to update the whole site
// ============================================================
export const SITE_URL = "https://sameersamriya04-art.github.io/luxury-stay-studio/";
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

export const PDF = { href: "assets/docs/Luxury_Stay_Studio_Portfolio.pdf", label: "6 pages · 2.5 MB" };

export const BRAND = {
  name: "Luxury Stay Studio",
  short: "LSS",
  descriptor: "AI Creative & Digital Agency",
  tagline: "We Create. We Design. We Elevate Brands.",
};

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
    lead: "Cinematic, AI-assisted advertising that makes a brand impossible to scroll past.",
    items: ["AI-generated commercial concepts", "Product advertisements", "Brand promotional videos", "Social media ad creatives"],
    from: "$150",
    image: "aoe-firepit",
    alt: "Warm sunset lounge with a fire pit — AI-assisted imagery from an LSS concept film",
  },
  {
    id: "web",
    num: "02",
    title: "Website Design & Development",
    short: "Website Design",
    lead: "Premium websites that look expensive, load fast and turn visitors into enquiries.",
    items: ["Premium business websites", "Modern landing pages", "Interactive 3D websites", "E-commerce websites"],
    from: "$500",
    image: "web-division",
    alt: "Detail of the Luxury Stay Studio website: 3D gold frames over a cliffside villa, designed and built by LSS",
  },
  {
    id: "property",
    num: "03",
    title: "Property Cinematics",
    short: "Property Cinematics",
    lead: "Films that let guests feel a villa, hotel or resort before they book it.",
    items: ["Luxury villa films", "Hotel and resort promotional videos", "AI photo-to-video production", "Hospitality promotional campaigns"],
    from: "$300",
    image: "vim-sunset",
    alt: "Tropical villa with an infinity pool at dusk — still from Villa in Motion",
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
  { title: "Three disciplines, one standard", text: "Advertising, websites and property films from one studio, so your brand looks consistent everywhere it appears." },
  { title: "Direct founder communication", text: "You talk directly with the studio's founder — no account managers, no hand-offs, no lost details." },
  { title: "Remote-first and international", text: "Briefs, reviews and delivery happen by email, WhatsApp and video call, for clients in any time zone." },
  { title: "AI-assisted, clearly disclosed", text: "AI speeds up concepts and visuals. We never present AI-generated imagery as recorded footage." },
  { title: "Transparent starting prices", text: "Published starting points and a written quote before any work begins — no surprises." },
  { title: "Crafted for every screen", text: "Edits, sound, typography and code are finished with care and checked on phones and desktops." },
];

// Our creative process (includes the property production breakdown)
export const PROCESS = [
  { title: "Brief & assets", text: "You share your goals and assets: property or product photographs, brand guidelines, logos, any footage you already have, or your current website." },
  { title: "Creative direction", text: "We shape the concept, story, mood and structure — the script for an ad, the story of a property film or the layout of a website." },
  { title: "AI-assisted production", text: "AI-assisted animation and visuals for ads and property films; design and development for websites. AI-generated elements are always disclosed." },
  { title: "Editing & finishing", text: "Cinematic editing, music, sound design and colour — or, for websites, content, performance and testing on phones and desktops." },
  { title: "Final delivery", text: "You receive the finished files or the live website, in the formats agreed in your quote." },
];

export const PRICING = [
  {
    id: "ai-ads",
    name: "AI Advertisements",
    from: "$150",
    note: "Starting price",
    items: ["AI-generated commercial concept", "Product or brand promotional video", "Formats for social media", "Music and sound design"],
  },
  {
    id: "property",
    name: "Signature Property Film",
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
    from: "$500",
    note: "Starting price",
    items: ["Premium business website or landing page", "Responsive design for phones and desktops", "Interactive 3D and e-commerce quoted by scope", "Enquiry and contact integration"],
  },
];

export const CUSTOM_PLANS = [
  { name: "Multi-video Campaigns", text: "Several films or ad variations for a launch, season or portfolio of properties." },
  { name: "Monthly Hospitality Partnerships", text: "Ongoing content for hotels, resorts and property managers." },
  { name: "Custom Projects", text: "Anything that combines advertising, web and film — scoped around your goals." },
];

export const FAQ = [
  { q: "What photographs do you need?", a: "For property films: high-resolution photographs of everything you want featured — exterior, key rooms, pool, views and amenities — plus your logo. For ads: product photos and brand assets. After reviewing them we'll tell you if anything is missing." },
  { q: "Do you work with international clients?", a: "Yes. Production is remote-first, so we work with clients anywhere. Briefs, reviews and delivery happen by email, WhatsApp and video call, and prices are quoted in USD." },
  { q: "Is the production AI-assisted?", a: "Yes. We use AI-assisted tools to create and animate visuals, combined with human creative direction, editing and sound design. AI-generated imagery is always disclosed and never presented as recorded footage. Our portfolio concept films are labelled as AI-assisted concepts." },
  { q: "Do you provide on-location filming?", a: "No. On-location filming and drone flights are not part of our current remote-production offer. We work from photographs and footage you supply — including drone footage you already have." },
  { q: "How long does production take?", a: "It depends on the scope and the assets you supply. We confirm a delivery date in your written quote before work begins, and you can tell us your deadline in the enquiry form." },
  { q: "How many revisions are included?", a: "The Signature Property Film includes two revision rounds. For other projects, the number of revision rounds is stated in your quote." },
  { q: "Can you work with multiple properties?", a: "Yes. Multi-video campaigns and monthly hospitality partnerships are quoted individually, based on the number of properties and deliverables." },
  { q: "How do payments work?", a: "Every project starts with a written quote covering price, deliverables and timeline. Payment terms — including any deposit and the final payment — are set out in that quote and in our Terms of Service." },
  { q: "Do you also build websites and ads, not only property films?", a: "Yes. LSS has three divisions: AI advertisement production, website design and development, and property cinematics. You can combine them in one project." },
];

export const SERVICE_OPTIONS = [
  "AI Advertisement Production",
  "Website Design & Development",
  "Property Cinematics",
  "Multi-video Campaign",
  "Monthly Hospitality Partnership",
  "Other / Not sure yet",
];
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
