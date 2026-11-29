# SURPRISE — The Men's Edit · Concept website demo

A concept website for **Surprise The Mens Wear** (Godara Collage, 102, Main Road, H Block,
Sri Ganganagar, Rajasthan 335001). It was made to show the owner how the store could look online.
**It is not an official site, and the owner has not commissioned or approved it.**

Live build: `/surprise/` on this repository's GitHub Pages site
(https://sameersamriya04-art-luxury-stay-studio.github.io/luxury-stay-studio/surprise/). The page is set to `noindex`.

## Stack
React 18 · TypeScript · Vite · Tailwind CSS · Framer Motion · GSAP + ScrollTrigger · Lenis ·
Three.js / React Three Fiber (desktop and tablet only, lazy-loaded) · Lucide icons.

## Edit content — no design work needed
| What | File |
|---|---|
| Phone, WhatsApp number and message, address, maps query, opening hours, social links | `src/config/site.ts` |
| Categories, products, demo prices, sizes, lookbook, story chapters | `src/data/catalog.ts` |
| Images (each as `-640/-1280` or `-800/-1600` `.webp` + `.avif`) | `public/img/` |

## Needs the owner's confirmation before launch
- **Phone/WhatsApp:** `+91 96100 66999` is a *provisional demo contact* from the Google listing.
  A directory also lists `+91 98281 24194`. Set `phone` and `whatsapp.number` once the owner confirms.
- **Opening hours** stay hidden (`hours: null`) because the directories disagree.
- **Instagram / Facebook:** `null`. They show as "link to be added" until real URLs are set.
- **Categories and products** are proposed demo content. They are not inventory, prices or stock.
- **Brand story:** the About section has a clearly marked owner placeholder. No history or claims were invented.
- **Photography** comes from Unsplash and is representative, not store photography. The Ethnic Wear
  collection uses a gold jaali artwork until store photos are supplied. Replace the photos with the
  store's own shots when they are available.

## Commands
```bash
cd demos/surprise-menswear
npm install
npm run dev      # http://localhost:5173
npm run build    # type-checks, then writes the site to <repo>/surprise/
```
Commit `demos/surprise-menswear/` **and** the generated `surprise/` folder.

## What works in the demo
Sticky nav (transparent over the hero, then solid; hides on scroll) · mobile menu · search (press "/") ·
collection → product filtering · sort · size selection · quick-view modal · wishlist · bag drawer with
quantity controls, subtotal and an empty state · "Send Bag on WhatsApp" (prefilled with the bag's items) ·
floating WhatsApp button · back-to-top · Google Map, directions and click-to-call · loader ·
desktop cursor ring (the native cursor stays visible) · reduced-motion support (no smooth scroll,
pinning or WebGL).

**No payments, orders or personal data are collected.** The bag and wishlist are kept only in the
visitor's own browser.

## Path to production
- `src/services/catalog.ts` is the only data access layer. Point it at a product API or database
  (headless commerce or a custom admin dashboard).
- `src/store/shop.tsx` holds the bag. Sync it to a cart/order API, then hand checkout to a payment
  gateway (e.g. Razorpay) and a shipping integration.
- Add an admin dashboard for products, stock, orders and content, plus real delivery and return
  policies written by the owner.
