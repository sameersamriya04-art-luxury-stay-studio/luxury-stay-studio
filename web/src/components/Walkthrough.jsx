import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize, Minimize, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { prefersReducedMotion } from "../lib/env";
import { img } from "../data/content";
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

export default function Walkthrough() {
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
