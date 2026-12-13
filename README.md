# Luxury Stay Studio — Official Website (v3, AI Creative & Digital Agency)

**We Create. We Design. We Elevate Brands.** · AI CREATIVE & DIGITAL AGENCY
Live site: see the repository's Settings → Pages for the current address.
A backup of the previous property-only site is on the branch `backup/property-cinematics-site-2026-11-29`.
Contact: lss.propertymedia@gmail.com · WhatsApp +91 63671 42927

Built with React, Vite, Three.js / React Three Fiber, GSAP + ScrollTrigger,
Lenis smooth scrolling, Framer Motion, Tailwind CSS and Lucide icons.

---

## How the project is organised

| Folder / file | What it is |
|---|---|
| `web/` | **The source code** — this is what you edit |
| `web/src/data/pricing.js` | **All packages & prices** — website, AI ad and property packages, monthly maintenance plans, combined bundles, builder add-ons, exclusions and pricing terms. Package cards, comparison tables, the custom builder and the enquiry form all read from this one file |
| `web/src/data/content.js` | **All site settings & text**: email, WhatsApp, Instagram, the three divisions, portfolio items, case studies, pricing, process, FAQ, form options, markets |
| `web/privacy.html`, `web/terms.html` | Privacy Policy and Terms of Service (built to `privacy.html` / `terms.html` in the root) |
| `web/src/components/` | One file per section: Hero, Statement, Services, Work (filterable), Walkthrough (scroll-driven villa walkthrough; scene viewer for reduced-motion visitors), CaseStudies, WhyLSS (about), Process, Packages, Builder (custom package builder), Reach, FAQ, FinalCTA + ContactForm, Footer |
| `web/src/lib/quote.js` | The shared package selection used by package cards, the builder and the enquiry form |
| `web/src/three/` | The 3D scenes (hero villa scene, globe) |
| `index.html` + `bundle/` (repo root) | **The built website** that GitHub Pages serves. Generated — don't edit by hand |
| `assets/images/web/` | Optimised WebP images (960px for phones, 1920px for large screens) |
| `assets/video/` | The two concept films (originals, 1920×1080) and two short preview loops |
| `assets/images/web/scene-*.webp` | High-quality stills for the Villa in Motion scene viewer |
| `assets/walk/d`, `assets/walk/m` | Scroll walkthrough frames (207 each, 6 fps from the original 1080p film; `d` = 1600 px for large screens, `m` = 960 px for phones) |
| `assets/docs/Luxury_Stay_Studio_Portfolio.pdf` | The downloadable agency portfolio (LSS International Agency Portfolio, 7 pages) — replace this file, keeping the name, to update it |
| `assets/logo/` | Monogram logo, favicons (32/180/192/512 px) |

## Making changes (on a computer)

You need [Node.js](https://nodejs.org) (version 18 or newer) installed once.

```bash
cd web
npm install        # first time only
npm run dev        # live preview at http://localhost:5173 while you edit
npm run build      # builds the final site into the repo root (index.html + bundle/)
```

Then commit and push everything (including `index.html` and `bundle/`).
GitHub Pages updates the live site automatically within 1–2 minutes.

> Editing the root `index.html` directly won't stick — `npm run build` regenerates it.
> Edit files in `web/` instead.

### Things only you can fill in (marked on the legal pages)

- Founder name/photo (optional) in `web/src/components/WhyLSS.jsx`.
- Legal business name and address, deposit percentage, payment methods, retention period,
  usage-rights wording and governing law in `web/privacy.html` / `web/terms.html`
  (highlighted "to be confirmed" items). **Have both pages reviewed by a lawyer.**
- AI advertisement portfolio pieces: add them to `WORK` in `content.js` with
  `category: "AI Advertisements"` — the "showcase in production" card then disappears for that filter
  once you also remove `AdsComingSoon` from `Work.jsx`.
- Logo: the new gold monogram is used for the favicon, header, footer, loading screen and sharing image
  (`assets/logo/lss-monogram.png` = same artwork with the black background removed; the original file is
  `assets/logo/lss-monogram-original.png`). No full wordmark file was supplied, so the name is set in the
  site's serif type beside the monogram. The old wordmark `lss-logo.png` is kept but no longer used.

### Changing prices
Edit `web/src/data/pricing.js` only. Every price on the site updates from it.
Note: the downloadable PDF portfolio is a separate file and must be updated by hand if prices change.

### 360° property tours
The Villa in Motion viewer is ready for genuine 360° panoramas (equirectangular, 2:1) via the
`panorama` field of each scene in `Walkthrough.jsx`, but none exist yet, so no 360° mode is shown.

### Common edits — all in `web/src/data/content.js`

- **Add your Instagram:** set `INSTAGRAM_HANDLE = "yourhandle"` (without the @). The footer link appears automatically.
- **Change WhatsApp:** `WHATSAPP_NUMBER` (digits with country code) and `WHATSAPP_DISPLAY`.
- **Change email:** `EMAIL`.
- **Edit services, process steps, markets or project text:** edit the lists in the same file.

## Deployment (GitHub Pages)

No special setup is needed. Pages is set to **Deploy from a branch → `/ (root)`**, and the
build writes the finished site straight into the root (`index.html`, `bundle/`, `.nojekyll`).

## Performance & accessibility

- The 3D code (Three.js) only downloads on devices that will use it. Phones with little memory,
  visitors who prefer reduced motion, and browsers without WebGL get a static cinematic image
  and a flat dotted world map instead.
- 3D scenes pause automatically when scrolled out of view.
- Phones download the smaller 960px images.
- "Reduce motion" settings are respected (no smooth scrolling, pinning or 3D).
- Visitors without JavaScript still see the films, PDF link, email and WhatsApp.

## Honesty notes

- *The Art of Escape* and *Villa in Motion* are labelled everywhere as **AI-assisted concept
  projects, not commissioned client work**. Site imagery comes from these concept films.
- AI advertisements have no portfolio pieces yet: that filter shows an honest "showcase in production" card.
- LSS is presented as **remote-first**: clients supply photos and footage; LSS edits, grades,
  adds sound and creates disclosed AI-assisted concept work. "Aerial Footage Editing" means
  editing client-supplied drone clips — the site states that LSS does not film on location or fly drones.
- The markets in Global Reach are **focus markets**, not a list of past clients.
- No testimonials, client names, awards or results are shown.
