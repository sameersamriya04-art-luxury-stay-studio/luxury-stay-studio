import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Maximize, Minimize, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { ScrollTrigger } from "../lib/smooth";
import { prefersReducedMotion } from "../lib/env";
import { img, PROJECTS } from "../data/content";
import { setQuote } from "../lib/quote";
import Magnetic from "./Magnetic";
import VideoModal from "./VideoModal";
import { onAnchorClick } from "./Header";

/* ------------------------------------------------------------------
   Villa in Motion — cinematic scene viewer
   Plays the ORIGINAL 1920×1080 film (no re-encoding) inside a 16:9 stage
   with object-fit: contain, so the complete frame is always visible.
   Scenes are back-to-back time ranges of that film (dissolves play naturally);
   jumps land on a clean frame. Each scene has a high-quality still
   (from the same film) shown while the player seeks.

   360° support: add `panorama: "path/to/equirectangular-2x1.jpg"` to a
   scene when genuine panoramic source images exist. None exist yet, so no
   360° mode is shown (ordinary photos are never presented as 360°).
   ------------------------------------------------------------------ */

const FILM = "assets/video/Villa_In_Motion_LSS_1080p24.mp4";
const SCENES = [
  { id: "courtyard", title: "The Courtyard", sub: "Stone · timber · tropical garden", start: 5.8, end: 10.0, panorama: null },
  { id: "reflection", title: "The Reflection Pool", sub: "Sky, water and horizon in one line", start: 10.0, end: 16.0, panorama: null },
  { id: "living", title: "The Living Room", sub: "Open-plan calm, framed in glass", start: 16.0, end: 21.6, panorama: null },
  { id: "suite", title: "The Suite", sub: "Linen, timber and a garden view", start: 21.6, end: 27.0, panorama: null },
  { id: "terrace", title: "The Pool Terrace", sub: "Indoor–outdoor living, sunlit", start: 27.0, end: 33.3, panorama: null },
  { id: "golden", title: "Golden Hour", sub: "The villa, lit for the evening", start: 33.3, end: 40.3, panorama: null },
];
const stillOf = (id) => img(`scene-${id}`);

function SceneViewer() {
  const section = useRef(null);
  const stage = useRef(null);
  const video = useRef(null);
  const [scene, setScene] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [seeking, setSeeking] = useState(true); // show the still until the frame is ready
  const [progress, setProgress] = useState(0);
  const [failed, setFailed] = useState(false);
  const [full, setFull] = useState(false);
  const [loaded, setLoaded] = useState(false); // video src attached (only when near view)
  const userPaused = useRef(false);
  const visible = useRef(false);
  const tryAutoplay = () => {
    const v = video.current;
    if (v && visible.current && !userPaused.current && !prefersReducedMotion() && v.paused) { const p = v.play(); if (p && p.catch) p.catch(() => {}); }
  };
  const sceneRef = useRef(0);
  sceneRef.current = scene;

  const goTo = useCallback((i, play) => {
    const v = video.current;
    const n = (i + SCENES.length) % SCENES.length;
    setScene(n);
    setProgress(0);
    if (!v || failed) return;
    setSeeking(true);
    v.currentTime = SCENES[n].start;
    if (play) { const p = v.play(); if (p && p.catch) p.catch(() => setPlaying(false)); }
  }, [failed]);

  // Attach the film when the section approaches; autoplay muted when visible (never with sound)
  useEffect(() => {
    if (!("IntersectionObserver" in window)) { setLoaded(true); return; }
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) setLoaded(true); }, { rootMargin: "800px 0px" });
    const vis = new IntersectionObserver(([e]) => {
      visible.current = e.isIntersecting;
      const v = video.current;
      if (e.isIntersecting) tryAutoplay();
      else if (v && !v.paused) v.pause();
    }, { threshold: 0.5 });
    near.observe(section.current);
    vis.observe(stage.current);
    return () => { near.disconnect(); vis.disconnect(); };
  }, []);

  // Track the current scene and loop within the walkthrough
  useEffect(() => {
    const v = video.current;
    if (!v || !loaded) return;
    const onMeta = () => { v.currentTime = SCENES[0].start; tryAutoplay(); };
    const onTime = () => {
      const t = v.currentTime;
      const s = SCENES[sceneRef.current];
      if (t >= s.end - 0.05) {
        if (sceneRef.current === SCENES.length - 1) { goTo(0, !v.paused); return; }
        const next = SCENES.findIndex((x) => t < x.end);
        if (next > sceneRef.current && t >= SCENES[next].start - 0.3) { setScene(next); setProgress(0); return; }
        if (next > sceneRef.current) { goTo(next, !v.paused); return; }
      }
      setProgress(Math.max(0, Math.min(1, (t - s.start) / (s.end - s.start))));
    };
    const onSeeked = () => setSeeking(false);
    const onPlaying = () => { setPlaying(true); setSeeking(false); };
    const onPause = () => setPlaying(false);
    const onErr = () => setFailed(true);
    v.addEventListener("loadedmetadata", onMeta);
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("seeked", onSeeked);
    v.addEventListener("playing", onPlaying);
    v.addEventListener("pause", onPause);
    v.addEventListener("error", onErr);
    return () => {
      v.removeEventListener("loadedmetadata", onMeta);
      v.removeEventListener("timeupdate", onTime);
      v.removeEventListener("seeked", onSeeked);
      v.removeEventListener("playing", onPlaying);
      v.removeEventListener("pause", onPause);
      v.removeEventListener("error", onErr);
    };
  }, [loaded, goTo]);

  useEffect(() => {
    const onFs = () => setFull(!!(document.fullscreenElement || document.webkitFullscreenElement));
    document.addEventListener("fullscreenchange", onFs);
    document.addEventListener("webkitfullscreenchange", onFs);
    return () => { document.removeEventListener("fullscreenchange", onFs); document.removeEventListener("webkitfullscreenchange", onFs); };
  }, []);

  const togglePlay = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) { userPaused.current = false; const p = v.play(); if (p && p.catch) p.catch(() => {}); }
    else { userPaused.current = true; v.pause(); }
  };
  const toggleMute = () => { const v = video.current; if (v) { v.muted = !v.muted; setMuted(v.muted); } };
  const toggleFull = () => {
    const el = stage.current;
    if (document.fullscreenElement || document.webkitFullscreenElement) { (document.exitFullscreen || document.webkitExitFullscreen).call(document); return; }
    if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
    else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
    else if (video.current && video.current.webkitEnterFullscreen) video.current.webkitEnterFullscreen(); // iPhone
  };
  const onKey = (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); goTo(scene + 1, playing); }
    if (e.key === "ArrowLeft") { e.preventDefault(); goTo(scene - 1, playing); }
  };

  const s = SCENES[scene];
  const still = stillOf(s.id);
  const btn = "grid h-11 w-11 place-items-center text-ivory transition-colors hover:text-gold focus-visible:outline focus-visible:outline-1 focus-visible:outline-gold";

  return (
    <section ref={section} id="walkthrough" className="bg-ink py-[12vh]" aria-labelledby="walk-title">
      <div className="container-lux">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-4">Featured Project · Property Cinematics</p>
            <h2 id="walk-title" className="display text-[clamp(38px,5vw,72px)]">Villa in Motion <em className="text-gold">walkthrough.</em></h2>
          </div>
          <p className="max-w-sm text-[13px] uppercase tracking-wide2 text-ivory/50">AI-assisted concept film — not a real property, not client work</p>
        </div>
      </div>

      {/* Stage: complete 16:9 frame, sized to fit both the width and the screen height */}
      <div className="mx-auto mt-10 px-0 sm:px-8 lg:px-12" style={{ maxWidth: "min(1600px, calc((100svh - 150px) * 16 / 9 + 96px))" }}>
        <div
          ref={stage}
          className={`group relative w-full overflow-hidden bg-black ${full ? "flex h-full items-center" : "aspect-video"}`}
          tabIndex={0}
          onKeyDown={onKey}
          role="region"
          aria-roledescription="scene viewer"
          aria-label={`Villa in Motion, scene ${scene + 1} of ${SCENES.length}: ${s.title}. Use left and right arrow keys to change scene.`}
        >
          {loaded && !failed && (
            <video
              ref={video}
              className="absolute inset-0 h-full w-full object-contain"
              src={FILM}
              muted={muted}
              playsInline
              preload="metadata"
              poster={stillOf(SCENES[0].id).src}
              aria-hidden="true"
            />
          )}
          {/* Still for the current scene while the film seeks or before it loads */}
          <img
            src={still.src}
            srcSet={still.srcSet}
            sizes="(min-width: 1280px) 1600px, 100vw"
            alt={`${s.title} — still from Villa in Motion (AI-assisted concept)`}
            className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-500 ${seeking || failed || !loaded ? "opacity-100" : "opacity-0"}`}
            decoding="async"
          />

          {/* Scene title */}
          <div key={s.id} className="pointer-events-none absolute bottom-16 left-4 animate-[fadeUp_.8s_ease-out] sm:bottom-20 sm:left-8">
            <p className="text-[10px] uppercase tracking-luxe text-gold">0{scene + 1} / 0{SCENES.length}</p>
            <p className="mt-1 font-serif text-[clamp(22px,3.2vw,48px)] font-light uppercase leading-none tracking-[0.04em] text-ivory [text-shadow:0_2px_24px_rgba(0,0,0,.55)]">{s.title}</p>
            <p className="mt-2 hidden text-[11px] uppercase tracking-wide2 text-ivory/80 [text-shadow:0_1px_12px_rgba(0,0,0,.6)] sm:block">{s.sub}</p>
          </div>

          {failed && (
            <div className="absolute inset-x-0 top-0 bg-ink/80 p-4 text-center text-[13px] text-ivory/80" role="status">
              The film could not be loaded. <a href={FILM} className="text-gold underline">Open the film directly</a>.
            </div>
          )}

          {/* Controls */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent pt-10">
            <div className="h-[2px] w-full bg-ivory/15" aria-hidden="true">
              <div className="h-full bg-gold transition-[width] duration-300 ease-linear" style={{ width: `${((scene + progress) / SCENES.length) * 100}%` }} />
            </div>
            <div className="flex items-center justify-between px-1 sm:px-3">
              <div className="flex items-center">
                <button type="button" onClick={() => goTo(scene - 1, playing)} className={btn} aria-label="Previous scene"><ChevronLeft size={20} /></button>
                <button type="button" onClick={togglePlay} className={btn} aria-label={playing ? "Pause" : "Play"} disabled={failed}>{playing ? <Pause size={18} /> : <Play size={18} fill="currentColor" />}</button>
                <button type="button" onClick={() => goTo(scene + 1, playing)} className={btn} aria-label="Next scene"><ChevronRight size={20} /></button>
                <button type="button" onClick={toggleMute} className={btn} aria-label={muted ? "Turn sound on" : "Turn sound off"} disabled={failed}>{muted ? <VolumeX size={18} /> : <Volume2 size={18} />}</button>
              </div>
              <button type="button" onClick={toggleFull} className={btn} aria-label={full ? "Exit fullscreen" : "View fullscreen"}>{full ? <Minimize size={18} /> : <Maximize size={18} />}</button>
            </div>
          </div>
        </div>

        {/* Scene navigation */}
        <ol className="mt-4 flex gap-2 overflow-x-auto px-5 pb-2 sm:px-0" aria-label="Scenes">
          {SCENES.map((x, i) => (
            <li key={x.id} className="shrink-0">
              <button
                type="button"
                onClick={() => goTo(i, true)}
                aria-current={i === scene ? "true" : undefined}
                className={`flex min-h-[44px] items-center gap-2 border px-3 text-[11px] uppercase tracking-[0.14em] transition-colors ${i === scene ? "border-gold text-gold" : "border-line text-ivory/60 hover:border-gold/50 hover:text-ivory"}`}
              >
                <span className="font-serif text-[13px] italic">0{i + 1}</span>{x.title.replace(/^The /, "")}
              </button>
            </li>
          ))}
        </ol>
      </div>

      <div className="container-lux mt-8 flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-xl text-[14px] leading-relaxed text-ivory/55">
          Shown at the film's native 1920 × 1080 resolution, with the complete frame visible on every screen. Turn on fullscreen for the most immersive view.
        </p>
        <a href="#packages" onClick={(e) => onAnchorClick(e, "#packages")} className="btn btn-ghost">See Property Packages</a>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   Scroll-driven walkthrough (the main experience)
   The section stays on screen while the visitor scrolls; scrolling moves
   through the villa frame by frame and each room's title fades in sync.
   Frames are taken straight from the original 1920×1080 film (6 per second,
   high-quality WebP): 1600 px wide for large screens, 960 px for phones.
   The complete 16:9 frame is shown — it is only filled edge-to-edge when the
   screen is close to 16:9 (at most ~10% trimmed), never cropped to portrait.
   Reduced-motion / data-saver visitors get the scene viewer above instead.
   ------------------------------------------------------------------ */

const FRAMES = 207; // 34.5 s of film (5.8 s → 40.3 s) at 6 fps
const framePath = (set, i) => `assets/walk/${set}/${String(i).padStart(3, "0")}.webp`;
const CHAPTERS = [
  { title: "The Courtyard", sub: "Stone · timber · tropical garden", from: 0.0, to: 0.11, pos: "center" },
  { title: "The Reflection Pool", sub: "Sky, water and horizon in one line", from: 0.113, to: 0.293, pos: "left" },
  { title: "The Living Room", sub: "Open-plan calm, framed in glass", from: 0.296, to: 0.455, pos: "topLeft" },
  { title: "The Suite", sub: "Linen, timber and a garden view", from: 0.458, to: 0.603, pos: "right" },
  { title: "The Pool Terrace", sub: "Indoor–outdoor living, sunlit", from: 0.606, to: 0.739, pos: "bottomLeft" },
  { title: "Golden Hour", sub: "The villa, lit for the evening", from: 0.774, to: 0.9, pos: "center" },
];
const WIDE = "(min-width: 1024px), (orientation: landscape) and (max-height: 600px)"; // same as the Tailwind `wide:` screen
const BASE = "inset-x-0 bottom-0 items-end justify-start text-left";
const POS = {
  center: `${BASE} wide:inset-0 wide:items-center wide:justify-center wide:text-center`,
  left: `${BASE} wide:inset-y-0 wide:left-0 wide:right-auto wide:items-center wide:justify-start wide:pl-[6vw]`,
  right: `${BASE} wide:inset-y-0 wide:left-auto wide:right-0 wide:items-center wide:justify-end wide:text-right wide:pr-[6vw]`,
  topLeft: `${BASE} wide:bottom-auto wide:top-0 wide:items-start wide:pl-[6vw] wide:pt-[20vh]`,
  bottomLeft: `${BASE} wide:pl-[6vw] wide:pb-[14vh]`,
};
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const envelope = (p, from, to) => {
  const len = to - from;
  const a = from + len * 0.12, b = from + len * 0.32, c = to - len * 0.3, d = to - len * 0.08;
  if (p <= a || p >= d) return 0;
  if (p < b) return (p - a) / (b - a);
  if (p > c) return (d - p) / (d - c);
  return 1;
};

export default function Walkthrough() {
  const [mode] = useState(() => {
    const saveData = typeof navigator !== "undefined" && navigator.connection && navigator.connection.saveData;
    return prefersReducedMotion() || saveData ? "viewer" : "scroll";
  });
  if (mode === "viewer") return <SceneViewer />;
  return <ScrollWalkthrough />;
}

function ScrollWalkthrough() {
  // Phone layout only when upright; sideways phones get the full-screen layout
  const [mobile] = useState(() => !window.matchMedia(WIDE).matches);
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
  const poster = img("scene-courtyard");

  useEffect(() => {
    // Pick the frame size the screen actually needs (never upscaled beyond the source)
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const need = Math.min(window.innerWidth, (window.innerHeight * 16) / 9) * dpr;
    const set = need > 1000 ? "d" : "m";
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
      for (let k = 0; k < 4; k++) worker();
    };
    const nearest = (i, dir) => {
      for (let k = i; k >= 0 && k < FRAMES; k += dir) if (imgs[k]) return k;
      return -1;
    };

    const ctx = canvas.current.getContext("2d");
    let w = 0, h = 0;
    const resize = () => {
      const r = canvas.current.getBoundingClientRect();
      w = canvas.current.width = Math.round(r.width * dpr);
      h = canvas.current.height = Math.round(r.height * dpr);
      ctx.imageSmoothingQuality = "high";
      kick();
    };

    // Complete frame (contain); fill edge-to-edge only if that trims ≤10%
    const drawFit = (im, alpha) => {
      const ir = im.width / im.height, cr = w / h;
      const trim = 1 - Math.min(ir, cr) / Math.max(ir, cr);
      const cover = trim <= 0.1;
      let dw, dh;
      if ((ir > cr) === cover) { dh = h; dw = h * ir; } else { dw = w; dh = w / ir; }
      ctx.globalAlpha = alpha;
      ctx.drawImage(im, (w - dw) / 2, (h - dh) / 2, dw, dh);
    };

    let current = 0;
    let raf = 0;
    let visible = false;
    const tick = () => {
      raf = 0;
      current += (target.current - current) * 0.14;
      if (Math.abs(target.current - current) < 0.0004) current = target.current;
      const pos = current * (FRAMES - 1);
      const i0 = Math.floor(pos);
      const a = nearest(i0, -1) >= 0 ? nearest(i0, -1) : nearest(i0, 1);
      const b = nearest(Math.min(i0 + 1, FRAMES - 1), 1);
      if (a >= 0) {
        ctx.globalAlpha = 1;
        ctx.fillStyle = "#000";
        ctx.fillRect(0, 0, w, h);
        drawFit(imgs[a], 1);
        if (b >= 0 && b !== a) {
          const t = clamp01((pos - a) / (b - a));
          if (t > 0.001) drawFit(imgs[b], t);
        }
        ctx.globalAlpha = 1;
      }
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
        outro.current.style.visibility = o > 0 ? "visible" : "hidden";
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
    resize();
    window.addEventListener("resize", resize);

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
    const poll = setInterval(() => visible && kick(), 250);

    return () => {
      alive = false;
      st.kill();
      io.disconnect();
      clearInterval(poll);
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [mobile]);

  const enquire = (e) => { setQuote({ interest: "Property Cinematics" }); onAnchorClick(e, "#enquire"); };
  const film = PROJECTS[1];

  return (
    <section ref={section} id="walkthrough" className="relative bg-ink" style={{ height: mobile ? "480vh" : "620vh" }} aria-labelledby="walk-title">
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden [@media(min-height:760px)]:justify-center wide:block">
        {/* Phones: heading above the frame */}
        <div className="relative z-10 px-5 pb-4 pt-[88px] wide:hidden">
          <p className="eyebrow">Featured Project · Property Cinematics</p>
          <h2 id="walk-title" className="mt-2 font-serif text-[30px] font-light leading-tight">A walk through <em className="text-gold">the villa.</em></h2>
          <p className="mt-1 text-[10px] uppercase tracking-wide2 text-ivory/45">AI-assisted concept film · not a real property · scroll to step inside</p>
        </div>

        {/* The film frame: full-width 16:9 on phones (nothing cropped), full screen on large screens */}
        <div className="relative aspect-video w-full shrink-0 overflow-hidden bg-black wide:absolute wide:inset-0 wide:aspect-auto">
          <img
            src={poster.src}
            srcSet={poster.srcSet}
            sizes="100vw"
            alt=""
            aria-hidden="true"
            className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-700 ${ready ? "opacity-0" : "opacity-100"}`}
          />
          <canvas ref={canvas} className="absolute inset-0 h-full w-full" aria-label="Villa in Motion — scroll to walk through the villa (AI-assisted concept)" role="img" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/40 via-transparent to-ink/60" aria-hidden="true" />

          {/* Room titles, synced to scroll */}
          {CHAPTERS.map((c, k) => (
            <div
              key={c.title}
              ref={(el) => (titles.current[k] = el)}
              className={`pointer-events-none absolute flex p-4 wide:p-0 ${POS[c.pos]}`}
              style={{ opacity: 0, willChange: "opacity, transform, filter" }}
              aria-hidden="true"
            >
              <div>
                <p className="mb-1 text-[9px] uppercase tracking-luxe text-gold wide:mb-3 wide:text-[11px]">0{k + 1} · Villa in Motion</p>
                <p className="font-serif text-[clamp(22px,6.4vw,40px)] font-light uppercase leading-[0.95] tracking-[0.04em] text-ivory [text-shadow:0_2px_30px_rgba(0,0,0,0.45)] wide:text-[clamp(48px,7.2vw,120px)] [@media(max-height:500px)]:!text-[40px]">
                  {c.title.split(" ").length > 2 ? <>{c.title.split(" ").slice(0, -2).join(" ")}<br className="hidden wide:block" /> {c.title.split(" ").slice(-2).join(" ")}</> : c.title}
                </p>
                <p className="mt-4 hidden text-[11px] uppercase tracking-luxe text-ivory/75 wide:block [@media(max-height:500px)]:!hidden">{c.sub}</p>
              </div>
            </div>
          ))}

          {/* Desktop: "now showing" card */}
          <div ref={intro} className="absolute bottom-10 left-12 z-10 hidden max-w-[300px] border border-ivory/15 bg-ink/55 p-5 backdrop-blur-md lg:block">
            <p className="flex items-center gap-2 text-[10px] uppercase tracking-wide2 text-gold"><span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" /> Now showing</p>
            <p className="mt-2 font-serif text-2xl">Villa in Motion</p>
            <p className="mt-1 text-[12px] text-ivory/65">AI-assisted luxury villa concept film · scroll to step inside</p>
            <button type="button" onClick={() => setPlaying(film)} className="mt-3 inline-flex items-center gap-2 text-[11px] uppercase tracking-wide2 text-ivory hover:text-gold">
              <Play size={12} fill="currentColor" aria-hidden="true" /> Watch full film 0:51
            </button>
          </div>
          <span className="chip absolute right-12 top-[100px] z-10 hidden wide:inline-flex [@media(max-height:500px)]:!hidden">AI-assisted concept</span>
        </div>

        {/* Desktop heading + progress rail */}
        <div className="pointer-events-none absolute left-12 top-[100px] z-10 hidden wide:block [@media(max-height:500px)]:!hidden">
          <p className="eyebrow">Featured Project · Property Cinematics</p>
          <h2 className="mt-2 font-serif text-[22px] font-light">A walk through <em className="text-gold">the villa</em></h2>
        </div>
        <div className="relative z-10 mt-4 flex items-center justify-between px-5 wide:absolute wide:bottom-10 wide:right-12 wide:mt-0 wide:flex-col wide:items-end wide:gap-4 wide:px-0 [@media(max-height:500px)]:!hidden" aria-hidden="true">
          <span ref={counter} className="font-serif text-lg italic text-gold">01 / 06</span>
          <span className="relative block h-px w-32 overflow-hidden bg-ivory/20 wide:h-28 wide:w-px">
            <span ref={bar} className="absolute inset-0 origin-left bg-gold wide:origin-top" style={{ transform: mobile ? "scaleX(0)" : "scaleY(0)" }} />
          </span>
        </div>

        {/* Phones: room index + film button under the frame */}
        <ol className="relative z-10 mt-4 grid grid-cols-2 gap-x-4 gap-y-2 px-5 wide:hidden" aria-label="Rooms in the walkthrough">
          {CHAPTERS.map((c, k) => (
            <li key={c.title} ref={(el) => (roomList.current[k] = el)} className="flex items-baseline gap-2 text-[12px] uppercase tracking-[0.14em] transition-[opacity,color] duration-500" style={{ opacity: k === 0 ? 1 : 0.35 }}>
              <span className="font-serif text-[13px] italic text-gold">0{k + 1}</span>{c.title.replace(/^The /, "")}
            </li>
          ))}
        </ol>
        <button type="button" onClick={() => setPlaying(film)} className="relative z-10 mx-5 mt-5 inline-flex min-h-[44px] items-center gap-2 self-start text-[11px] uppercase tracking-wide2 text-ivory hover:text-gold wide:hidden">
          <Play size={12} fill="currentColor" aria-hidden="true" /> Watch full film 0:51
        </button>

        {/* Outro CTA (covers the whole pinned screen so it fits phones too) */}
        <div ref={outro} className="absolute inset-0 z-20 flex items-center justify-center bg-ink/70 text-center backdrop-blur-[2px]" style={{ opacity: 0, pointerEvents: "none", visibility: "hidden" }}>
          <div className="px-6">
            <p className="eyebrow">Your property</p>
            <p className="display mt-3 text-[clamp(34px,5vw,72px)]">Its own <em className="text-gold">walkthrough.</em></p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Magnetic>
                <a href="#enquire" onClick={enquire} className="btn btn-gold">Create Your Property Film <ArrowUpRight size={15} aria-hidden="true" /></a>
              </Magnetic>
              <button type="button" onClick={() => setPlaying(film)} className="btn btn-ghost"><Play size={13} fill="currentColor" aria-hidden="true" /> Watch Full Film</button>
            </div>
            <a href="#packages" onClick={(e) => onAnchorClick(e, "#packages")} className="mt-5 inline-block text-[11px] uppercase tracking-wide2 text-ivory/60 underline-offset-4 hover:text-gold hover:underline">See property packages</a>
          </div>
        </div>
      </div>
      <VideoModal project={playing} onClose={close} />
    </section>
  );
}
