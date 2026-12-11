import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { ScrollTrigger } from "../lib/smooth";
import { isMobile, prefersReducedMotion } from "../lib/env";
import { PROJECTS } from "../data/content";
import Img from "./Img";
import Magnetic from "./Magnetic";
import VideoModal from "./VideoModal";
import { onAnchorClick } from "./Header";

/* ------------------------------------------------------------------
   Scroll-driven walkthrough of "Villa in Motion"
   The section stays on screen while the visitor scrolls; scrolling moves
   the film forward (or back) frame by frame, and each room's title fades
   in and out in sync. Frames are a pre-rendered image sequence (smoother
   than seeking a video): 207 frames at 6 fps, blended for fluid motion.
   ------------------------------------------------------------------ */

const FRAMES = 207;
const framePath = (set, i) => `assets/walk/${set}/${String(i).padStart(3, "0")}.webp`;

// Room chapters: start/end as a fraction of the walkthrough, plus title placement
const CHAPTERS = [
  { title: "The Courtyard", sub: "Stone · timber · tropical garden", from: 0.0, to: 0.11, pos: "center", still: "vim-courtyard" },
  { title: "The Reflection Pool", sub: "Sky, water and horizon in one line", from: 0.113, to: 0.293, pos: "left", still: "vim-reflection" },
  { title: "The Living Room", sub: "Open-plan calm, framed in glass", from: 0.296, to: 0.455, pos: "topLeft", still: "vim-living" },
  { title: "The Suite", sub: "Linen, timber and a garden view", from: 0.458, to: 0.603, pos: "right", still: "vim-bedroom" },
  { title: "The Pool Terrace", sub: "Indoor–outdoor living, sunlit", from: 0.606, to: 0.739, pos: "bottomLeft", still: "vim-poollounge" },
  { title: "Golden Hour", sub: "The villa, lit for the evening", from: 0.774, to: 0.9, pos: "center", still: "vim-sunset" },
];

// Phones: titles sit at the bottom-left of the frame. Large screens: varied placements.
const BASE = "inset-x-0 bottom-0 items-end justify-start text-left";
const POS = {
  center: `${BASE} lg:inset-0 lg:items-center lg:justify-center lg:text-center`,
  left: `${BASE} lg:inset-y-0 lg:left-0 lg:right-auto lg:items-center lg:justify-start lg:pl-[6vw]`,
  right: `${BASE} lg:inset-y-0 lg:left-auto lg:right-0 lg:items-center lg:justify-end lg:text-right lg:pr-[6vw]`,
  topLeft: `${BASE} lg:bottom-auto lg:top-0 lg:items-start lg:pl-[6vw] lg:pt-[20vh]`,
  bottomLeft: `${BASE} lg:pl-[6vw] lg:pb-[14vh]`,
};

const clamp01 = (v) => Math.max(0, Math.min(1, v));
// Opacity envelope: fade in over the first 22% of a window, out over the last 22%
const envelope = (p, from, to) => {
  const len = to - from;
  const a = from + len * 0.12, b = from + len * 0.32, c = to - len * 0.3, d = to - len * 0.08;
  if (p <= a || p >= d) return 0;
  if (p < b) return (p - a) / (b - a);
  if (p > c) return (d - p) / (d - c);
  return 1;
};

function StaticTour() {
  // Reduced motion / data saver: a calm grid of the rooms instead of scrubbing
  return (
    <section id="walkthrough" className="bg-ink py-[14vh]" aria-labelledby="walk-title">
      <div className="container-lux">
        <p className="eyebrow mb-6">Step Inside · Villa in Motion</p>
        <h2 id="walk-title" className="display text-[clamp(42px,6vw,88px)]">A walk through<br /><em className="text-gold">the villa.</em></h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CHAPTERS.map((c) => (
            <figure key={c.title} className="relative overflow-hidden">
              <Img name={c.still} sizes="(min-width:1024px) 33vw, 100vw" alt={`${c.title} — still from Villa in Motion`} className="aspect-[4/3] w-full object-cover" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-5">
                <p className="font-serif text-2xl uppercase tracking-[0.06em]">{c.title}</p>
                <p className="mt-1 text-[10px] uppercase tracking-luxe text-ivory/60">{c.sub}</p>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-6 text-[10px] uppercase tracking-wide2 text-ivory/40">AI-assisted concept film — not a real property</p>
      </div>
    </section>
  );
}

export default function Walkthrough() {
  const [mode] = useState(() => {
    const saveData = typeof navigator !== "undefined" && navigator.connection && navigator.connection.saveData;
    return prefersReducedMotion() || saveData ? "static" : "scroll";
  });
  const [mobile] = useState(() => isMobile());
  const section = useRef(null);
  const canvas = useRef(null);
  const titles = useRef([]);
  const intro = useRef(null);
  const outro = useRef(null);
  const counter = useRef(null);
  const bar = useRef(null);
  const roomList = useRef([]);
  const target = useRef(0);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(null);
  const close = useCallback(() => setPlaying(null), []);

  useEffect(() => {
    if (mode !== "scroll") return;
    const set = mobile ? "m" : "d";
    const imgs = new Array(FRAMES).fill(null);
    let started = false;
    let alive = true;

    // Progressive loading: a coarse pass first (every 8th frame), then fill in
    const load = () => {
      if (started) return;
      started = true;
      const order = [];
      const seen = new Set();
      [8, 4, 2, 1].forEach((step) => {
        for (let i = 0; i < FRAMES; i += step) if (!seen.has(i)) { seen.add(i); order.push(i); }
      });
      let next = 0;
      const worker = () => {
        if (!alive || next >= order.length) return;
        const i = order[next++];
        const im = new Image();
        im.decoding = "async";
        im.onload = () => { imgs[i] = im; if (i === 0) setReady(true); worker(); };
        im.onerror = () => worker();
        im.src = framePath(set, i);
      };
      for (let k = 0; k < 4; k++) worker(); // 4 parallel requests
    };

    const nearest = (i, dir) => {
      for (let k = i; k >= 0 && k < FRAMES; k += dir) if (imgs[k]) return k;
      return -1;
    };

    const ctx = canvas.current.getContext("2d");
    let w = 0, h = 0;
    const resize = () => {
      const r = canvas.current.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.current.width = Math.round(r.width * dpr);
      h = canvas.current.height = Math.round(r.height * dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    const drawCover = (im, alpha) => {
      const ir = im.width / im.height, cr = w / h;
      let dw, dh;
      if (ir > cr) { dh = h; dw = h * ir; } else { dw = w; dh = w / ir; }
      ctx.globalAlpha = alpha;
      ctx.drawImage(im, (w - dw) / 2, (h - dh) / 2, dw, dh);
    };

    let current = 0;
    let raf = 0;
    let visible = false;
    const tick = () => {
      raf = 0;
      // Ease toward the scroll position for a fluid, cinematic feel
      current += (target.current - current) * 0.14;
      if (Math.abs(target.current - current) < 0.0004) current = target.current;
      const pos = current * (FRAMES - 1);
      const i0 = Math.floor(pos), f = pos - i0;
      const a = nearest(i0, -1) >= 0 ? nearest(i0, -1) : nearest(i0, 1);
      const b = nearest(Math.min(i0 + 1, FRAMES - 1), 1);
      if (a >= 0) {
        ctx.clearRect(0, 0, w, h);
        drawCover(imgs[a], 1);
        if (b >= 0 && b !== a) {
          const span = b - a;
          const t = span > 0 ? clamp01((pos - a) / span) : f;
          if (t > 0.001) drawCover(imgs[b], t);
        }
        ctx.globalAlpha = 1;
      }
      // Synchronised titles
      let active = 0;
      CHAPTERS.forEach((c, k) => {
        const o = envelope(current, c.from, c.to);
        const el = titles.current[k];
        if (el) {
          el.style.opacity = o;
          el.style.transform = `translate3d(0, ${(1 - o) * 24}px, 0)`;
          el.style.filter = `blur(${(1 - o) * 8}px)`;
        }
        if (current >= c.from) active = k;
      });
      if (intro.current) intro.current.style.opacity = clamp01(1 - current / 0.05);
      if (outro.current) {
        const o = clamp01((current - 0.9) / 0.06);
        outro.current.style.opacity = o;
        outro.current.style.pointerEvents = o > 0.5 ? "auto" : "none";
      }
      if (counter.current) counter.current.textContent = `0${active + 1} / 0${CHAPTERS.length}`;
      roomList.current.forEach((li, k) => {
        if (!li) return;
        li.style.opacity = k === active ? "1" : "0.35";
        li.style.color = k === active ? "#C6A46A" : "";
      });
      if (bar.current) bar.current.style.transform = mobile ? `scaleX(${current})` : `scaleY(${current})`;
      if (visible && (current !== target.current || !imgs[Math.round(pos)])) raf = requestAnimationFrame(tick);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };

    const st = ScrollTrigger.create({
      trigger: section.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => { target.current = self.progress; kick(); },
    });

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) load();
        visible = e.isIntersecting;
        if (visible) kick();
      },
      { rootMargin: "150% 0px 150% 0px" }
    );
    io.observe(section.current);

    // keep redrawing while frames stream in
    const poll = setInterval(() => visible && kick(), 250);

    return () => {
      alive = false;
      st.kill();
      io.disconnect();
      clearInterval(poll);
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [mode, mobile]);

  if (mode === "static") return <StaticTour />;

  return (
    <section ref={section} id="walkthrough" className="relative bg-ink" style={{ height: mobile ? "520vh" : "620vh" }} aria-labelledby="walk-title">
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden lg:block">
        {/* Phones: header above the frame */}
        <div className="relative z-10 px-5 pb-4 pt-[88px] lg:hidden">
          <p className="eyebrow">Featured Project · Property Cinematics</p>
          <h2 id="walk-title" className="mt-2 font-serif text-[30px] font-light leading-tight">A walk through <em className="text-gold">the villa.</em></h2>
          <p className="mt-1 text-[10px] uppercase tracking-wide2 text-ivory/45">AI-assisted concept film · not a real property</p>
        </div>

        {/* The film frame: 4:5 on phones (sharp, never stretched), full-bleed on large screens */}
        <div className="relative mx-5 aspect-[4/5] max-h-[62svh] shrink-0 overflow-hidden bg-charcoal lg:absolute lg:inset-0 lg:m-0 lg:aspect-auto lg:max-h-none">
          <Img
            name="vim-courtyard"
            sizes="100vw"
            alt=""
            aria-hidden="true"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${ready ? "opacity-0" : "opacity-100"}`}
          />
          <canvas ref={canvas} className="absolute inset-0 h-full w-full" aria-label="Villa in Motion — scroll to walk through the villa (AI-assisted concept)" role="img" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/50 via-transparent to-ink/60" aria-hidden="true" />

          {/* Room titles, synced to scroll */}
          {CHAPTERS.map((c, k) => (
            <div
              key={c.title}
              ref={(el) => (titles.current[k] = el)}
              className={`pointer-events-none absolute flex p-5 lg:p-0 ${POS[c.pos]}`}
              style={{ opacity: 0, willChange: "opacity, transform, filter" }}
              aria-hidden="true"
            >
              <div>
                <p className="mb-3 text-[10px] uppercase tracking-luxe text-gold lg:text-[11px]">0{k + 1} · Villa in Motion</p>
                <p className="font-serif text-[clamp(34px,7.2vw,120px)] font-light uppercase leading-[0.95] tracking-[0.04em] text-ivory [text-shadow:0_2px_30px_rgba(0,0,0,0.35)]">
                  {c.title.split(" ").length > 2 ? <>{c.title.split(" ").slice(0, -2).join(" ")}<br />{c.title.split(" ").slice(-2).join(" ")}</> : c.title}
                </p>
                <p className="mt-4 text-[10px] uppercase tracking-luxe text-ivory/75 lg:text-[11px]">{c.sub}</p>
              </div>
            </div>
          ))}

          {/* Intro card (like a "now showing" label) */}
          <div ref={intro} className="absolute left-3 top-3 z-10 max-w-[260px] lg:top-auto lg:max-w-[300px] border border-ivory/15 bg-ink/55 p-4 backdrop-blur-md lg:bottom-10 lg:left-12 lg:p-5">
            <p className="flex items-center gap-2 text-[10px] uppercase tracking-wide2 text-gold"><span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" /> Now showing</p>
            <p className="mt-2 font-serif text-2xl">Villa in Motion</p>
            <p className="mt-1 text-[12px] text-ivory/65">AI-assisted luxury villa concept film · scroll to step inside</p>
            <button type="button" onClick={() => setPlaying(PROJECTS[1])} className="mt-3 inline-flex items-center gap-2 text-[11px] uppercase tracking-wide2 text-ivory hover:text-gold">
              <Play size={12} fill="currentColor" aria-hidden="true" /> Watch full film 0:51
            </button>
          </div>

          {/* Outro CTA */}
          <div ref={outro} className="absolute inset-0 z-10 flex items-center justify-center bg-ink/55 text-center" style={{ opacity: 0, pointerEvents: "none" }}>
            <div className="px-6">
              <p className="eyebrow">Your property</p>
              <p className="display mt-3 text-[clamp(34px,5vw,72px)]">Its own <em className="text-gold">walkthrough.</em></p>
              <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
                <Magnetic>
                  <a href="#contact" onClick={(e) => onAnchorClick(e, "#contact")} className="btn btn-gold">Create Your Property Film <ArrowUpRight size={15} aria-hidden="true" /></a>
                </Magnetic>
                <button type="button" onClick={() => setPlaying(PROJECTS[1])} className="btn btn-ghost"><Play size={13} fill="currentColor" aria-hidden="true" /> Watch Full Film</button>
              </div>
            </div>
          </div>

          <span className="chip absolute right-12 top-[100px] z-10 hidden lg:inline-flex">AI-assisted concept</span>
        </div>

        {/* Desktop heading + progress rail */}
        <div className="pointer-events-none absolute left-12 top-[100px] z-10 hidden lg:block">
          <p className="eyebrow">Featured Project · Property Cinematics</p>
          <h2 className="mt-2 font-serif text-[22px] font-light">A walk through <em className="text-gold">the villa</em></h2>
        </div>
        <div className="relative z-10 mt-4 flex items-center justify-between px-5 lg:absolute lg:bottom-10 lg:right-12 lg:mt-0 lg:flex-col lg:items-end lg:gap-4 lg:px-0" aria-hidden="true">
          <span ref={counter} className="font-serif text-lg italic text-gold">01 / 06</span>
          <span className="relative block h-px w-32 overflow-hidden bg-ivory/20 lg:h-28 lg:w-px">
            <span ref={bar} className="absolute inset-0 origin-left bg-gold lg:origin-top" style={{ transform: "scaleY(0)" }} />
          </span>
        </div>
        {/* Phones: room index under the frame, highlights the current room */}
        <ol className="relative z-10 mt-4 grid grid-cols-2 gap-x-4 gap-y-2 px-5 lg:hidden" aria-label="Rooms in the walkthrough">
          {CHAPTERS.map((c, k) => (
            <li key={c.title} ref={(el) => (roomList.current[k] = el)} className="flex items-baseline gap-2 text-[12px] uppercase tracking-[0.14em] transition-[opacity,color] duration-500" style={{ opacity: k === 0 ? 1 : 0.35 }}>
              <span className="font-serif text-[13px] italic text-gold">0{k + 1}</span>{c.title.replace(/^The /, "")}
            </li>
          ))}
        </ol>
      </div>
      <VideoModal project={playing} onClose={close} />
    </section>
  );
}
