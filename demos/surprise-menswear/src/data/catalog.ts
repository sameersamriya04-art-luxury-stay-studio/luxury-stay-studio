/**
 * ─────────────────────────────────────────────────────────────
 *  DEMO CATALOGUE — sample content for presentation only.
 *  Categories, products, prices and sizes are NOT the store's
 *  real inventory. Replace with owner-confirmed data, or connect
 *  a product database via src/services/catalog.ts.
 *
 *  `image` is the base name of a file in /public/img
 *  (each exists as -640/-1280 .webp and .avif).
 * ─────────────────────────────────────────────────────────────
 */

export type CategoryId = "casual" | "tees" | "shirts" | "ethnic" | "essentials" | "accessories";

export interface Category {
  id: CategoryId;
  title: string;
  description: string;
  /** null → shows the gold jaali artwork placeholder until a store photo is added */
  image: string | null;
  alt: string;
}

export interface Product {
  id: string;
  name: string;
  category: CategoryId;
  /** Demo price in INR — illustration only */
  price: number;
  /** Editable sample sizes — not stock availability */
  sizes: string[];
  image: string;
  alt: string;
  description: string;
}

export const CATEGORIES: Category[] = [
  {
    id: "casual",
    title: "Casual Wear",
    description: "Relaxed silhouettes and sharp layers for days that move fast.",
    image: "col-casual",
    alt: "Man in a tan suede jacket, black shirt and blue jeans leaning on a stone wall",
  },
  {
    id: "tees",
    title: "T-Shirts",
    description: "Clean crews and polos — the foundation of every wardrobe.",
    image: "col-tees",
    alt: "Bearded man in a plain white crew-neck T-shirt against a light wall",
  },
  {
    id: "shirts",
    title: "Shirts",
    description: "Crisp collars and confident cuts, from the office to the evening.",
    image: "col-shirts",
    alt: "Man in a white shirt and black trousers wearing sunglasses outdoors",
  },
  {
    id: "ethnic",
    title: "Ethnic Wear",
    description: "Festive and occasion dressing with heritage character.",
    image: null,
    alt: "Gold jaali pattern artwork — placeholder for ethnic wear photography",
  },
  {
    id: "essentials",
    title: "Everyday Essentials",
    description: "The pieces you reach for first — soft, simple, reliable.",
    image: "col-essentials",
    alt: "Neatly folded T-shirts in red, black, white, navy, maroon and yellow on dark wood",
  },
  {
    id: "accessories",
    title: "Accessories",
    description: "Belts, wallets and eyewear — the details that finish the look.",
    image: "p-wallet",
    alt: "Brown leather wallet suspended against a dark green background",
  },
];

export const PRODUCTS: Product[] = [
  {
    id: "midnight-blazer",
    name: "Midnight Tailored Blazer",
    category: "casual",
    price: 4999,
    sizes: ["S", "M", "L", "XL"],
    image: "hero-alt",
    alt: "Man in an all-black blazer and trousers walking past a brick building",
    description: "A sharp single-breasted blazer in deep black, styled tonal for evenings out.",
  },
  {
    id: "indigo-trucker",
    name: "Indigo Trucker Jacket",
    category: "casual",
    price: 2799,
    sizes: ["M", "L", "XL"],
    image: "p-denim-jacket",
    alt: "Dark indigo denim jacket with a contrast collar on a hanger against black",
    description: "Rigid-feel indigo denim with a contrast collar. Layers over tees and shirts.",
  },
  {
    id: "stone-chinos",
    name: "Stone Slim Chinos",
    category: "casual",
    price: 1699,
    sizes: ["30", "32", "34", "36"],
    image: "p-chinos",
    alt: "Man wearing khaki slim chinos with white sneakers and a denim jacket",
    description: "A tapered chino in a warm stone shade that pairs with almost everything.",
  },
  {
    id: "black-tee",
    name: "Essential Black Tee",
    category: "tees",
    price: 699,
    sizes: ["S", "M", "L", "XL", "XXL"],
    image: "p-black-tee",
    alt: "Man in a plain black T-shirt and sunglasses standing outdoors",
    description: "A heavyweight-feel black crew neck with a clean, structured drape.",
  },
  {
    id: "pique-polo",
    name: "Piqué Polo",
    category: "tees",
    price: 999,
    sizes: ["S", "M", "L", "XL"],
    image: "p-polos",
    alt: "Folded piqué polo shirts in slate blue, green, coral and grey",
    description: "Classic piqué polo with a soft collar — shown in four sample colours.",
  },
  {
    id: "white-oxford",
    name: "Crisp White Oxford",
    category: "shirts",
    price: 1499,
    sizes: ["38", "40", "42", "44"],
    image: "p-white-shirts",
    alt: "White and pale blue shirts hanging on a rail against a warm yellow wall",
    description: "A clean white shirt with a sharp collar — the one you'll wear the most.",
  },
  {
    id: "office-shirts",
    name: "Everyday Office Shirt",
    category: "shirts",
    price: 1299,
    sizes: ["38", "40", "42", "44"],
    image: "p-folded-shirts",
    alt: "Folded white, light blue and checked dress shirts on a white surface",
    description: "Easy-care shirting in quiet colours and fine checks for the working week.",
  },
  {
    id: "white-crew",
    name: "Pure White Crew Tee",
    category: "essentials",
    price: 599,
    sizes: ["S", "M", "L", "XL", "XXL"],
    image: "p-white-tee",
    alt: "Plain white T-shirt on a hanger against a dark concrete wall",
    description: "A soft, bright white crew neck. Wear it alone or under everything.",
  },
  {
    id: "grey-hoodie",
    name: "Grey Pullover Hoodie",
    category: "essentials",
    price: 1499,
    sizes: ["M", "L", "XL"],
    image: "p-hoodie",
    alt: "Person in a grey pullover hoodie seen from behind, overlooking hills",
    description: "Brushed-back fleece in heather grey for cool mornings and late evenings.",
  },
  {
    id: "tan-belt",
    name: "Tan Leather Belt",
    category: "accessories",
    price: 899,
    sizes: ["32", "34", "36", "38"],
    image: "col-accessories",
    alt: "Close-up of a tan leather belt with a brushed silver buckle",
    description: "A tan leather belt with a brushed metal buckle — smart or casual.",
  },
  {
    id: "round-sunglasses",
    name: "Round Metal Sunglasses",
    category: "accessories",
    price: 1199,
    sizes: ["One Size"],
    image: "p-sunglasses",
    alt: "Round gold-frame sunglasses with dark green lenses on a white surface",
    description: "Slim gold-tone round frames with dark lenses.",
  },
];

/** Horizontal lookbook gallery */
export const LOOKBOOK = [
  { image: "g-1", title: "Navy, Sharpened", alt: "Man in a navy suit with a white shirt walking past glass doors" },
  { image: "g-2", title: "Sky Blue Formal", alt: "Man in a light blue shirt, navy tie and beige trousers adjusting his watch" },
  { image: "g-3", title: "Black & Denim", alt: "Smiling man in a black T-shirt and jeans leaning against a wall" },
  { image: "g-4", title: "Leather Hour", alt: "Man in a black leather jacket and sunglasses crouching on a ledge" },
  { image: "g-5", title: "The Smart Flat-Lay", alt: "Flat-lay of dark jeans, a light shirt, a tan blazer and brown brogues" },
  { image: "g-6", title: "Windowpane Check", alt: "Man buttoning a blue windowpane-check three-piece suit" },
  { image: "g-7", title: "Weekend Check", alt: "Man in a green check overshirt over a mustard tee with sunglasses and a mask" },
] as const;

/** Pin-and-scroll story chapters */
export const CHAPTERS = [
  {
    no: "01",
    title: "Fit",
    line: "Everything starts with how it sits on you.",
    body: "Shoulders that line up. Sleeves that end where they should. A good fit makes the simplest outfit look intentional.",
    image: "ch-1",
    alt: "Man in a navy waistcoat and white shirt standing on a city street",
  },
  {
    no: "02",
    title: "Fabric",
    line: "Feel it before you see it.",
    body: "Soft cottons for everyday, crisp shirting for work, warm layers for winter evenings. The right fabric changes how you carry yourself.",
    image: "ch-3",
    alt: "Folded shirts in grey, cream and maroon on a wooden board against black",
  },
  {
    no: "03",
    title: "Finish",
    line: "The details people remember.",
    body: "A belt that matches, a watch that suits, a collar that stays sharp. Small choices, strong presence.",
    image: "ch-2",
    alt: "Man in a black crew-neck T-shirt and dark cap against a teal shutter",
  },
] as const;
