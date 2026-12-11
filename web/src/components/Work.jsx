import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Download, Play, Sparkles } from "lucide-react";
import { gsap } from "../lib/smooth";
import { prefersReducedMotion } from "../lib/env";
import { DIVISIONS, PDF, PROJECTS, SERVICE_OPTIONS, WORK } from "../data/content";
import Img from "./Img";
import Magnetic from "./Magnetic";
import VideoModal from "./VideoModal";
import { onAnchorClick } from "./Header";
import { requestQuote } from "./Services";

const FILTERS = ["All Work", ...DIVISIONS.map((d) => d.short)];

// Silent looping preview that plays inside the card while it's on screen
// (skipped only for "reduce motion" or data-saver visitors).
function usePreview(ref, src) {
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const v = ref.current;
    const saveData = navigator.connection && navigator.connection.saveData;
    if (!v || !src || prefersReducedMotion() || saveData || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!v.src) { v.muted = true; v.setAttribute("muted", ""); v.src = src; v.load(); }
          const pr = v.play();
          if (pr && pr.catch) pr.catch(() => {}); // autoplay refused: the still image stays
        } else if (!v.paused) v.pause();
      },
      { threshold: 0.15 }
    );
    io.observe(v.parentElement);
    const on = () => setPlaying(true);
    v.addEventListener("playing", on);
    return () => { io.disconnect(); v.removeEventListener("playing", on); v.pause(); };
  }, [ref, src]);
  return playing;
}

function WorkCard({ w, onPlay }) {
  const vid = useRef(null);
  const previewPlaying = usePreview(vid, w.preview);
  const isFilm = w.kind === "film";
  const p = isFilm ? PROJECTS[w.project] : null;

  const media = (
    <>
      <Img name={w.image} alt={w.alt} sizes="(min-width: 1024px) 45vw, 100vw" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1600ms] ease-luxe group-hover:scale-105" />
      {w.preview && (
        <video ref={vid} className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${previewPlaying ? "opacity-100" : "opacity-0"}`} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />
      )}
      <span className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" aria-hidden="true" />
      <span className="chip absolute left-4 top-4">{w.category}</span>
      {isFilm && (
        <>
          <span className="absolute bottom-4 right-4 bg-ink/70 px-2.5 py-1 text-[11px] tracking-[0.14em]">{previewPlaying ? "Preview · " : ""}Full film {p.runtime}</span>
          <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-ivory/70 text-ivory backdrop-blur-sm transition-all duration-500 group-hover:scale-110 group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
            <Play size={20} fill="currentColor" className="ml-1" aria-hidden="true" />
          </span>
        </>
      )}
    </>
  );

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col"
    >
      {isFilm ? (
        <button type="button" onClick={() => onPlay(p)} data-cursor="Play" className="relative block aspect-[16/10] w-full shrink-0 overflow-hidden bg-charcoal" aria-label={`Play ${w.title} — ${p.runtime} film`}>
          {media}
        </button>
      ) : (
        <a href={w.href} onClick={(e) => onAnchorClick(e, w.href)} data-cursor="View" className="relative block aspect-[16/10] w-full shrink-0 overflow-hidden bg-charcoal" aria-label={`${w.title} — back to the top of this site`}>
          {media}
        </a>
      )}
      <div className="mt-5">
        <h3 className="font-serif text-[clamp(26px,2.4vw,36px)] font-light leading-tight">{w.title}</h3>
        <p className="mt-1 text-[11px] uppercase tracking-wide2 text-gold">{w.type}</p>
        <p className="mt-2 text-[11px] uppercase tracking-wide2 text-ivory/45">{w.label}</p>
      </div>
    </motion.article>
  );
}

function AdsComingSoon() {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="flex aspect-[16/10] flex-col justify-center border border-dashed border-gold/40 bg-ink p-8"
    >
      <Sparkles className="text-gold" size={22} aria-hidden="true" />
      <h3 className="mt-4 font-serif text-[clamp(24px,2.2vw,32px)] font-light leading-tight">AI advertisement showcase in production</h3>
      <p className="mt-3 max-w-md text-[14px] leading-relaxed text-ivory/60">
        Our first AI advertisement pieces are being prepared for this portfolio. Ask us for current samples, or for a concept built
        around your own product or brand.
      </p>
      <a href="#contact" onClick={(e) => requestQuote(e, SERVICE_OPTIONS[0])} className="mt-5 inline-flex min-h-[44px] items-center gap-2 self-start text-[11px] font-medium uppercase tracking-wide2 text-gold">
        Request an AI Ad Concept <ArrowUpRight size={14} aria-hidden="true" />
      </a>
    </motion.article>
  );
}

export default function Work() {
  const root = useRef(null);
  const [filter, setFilter] = useState("All Work");
  // "Explore Service" buttons in the Services section choose a category here
  useEffect(() => {
    const onFilter = (e) => e.detail && FILTERS.includes(e.detail.category) && setFilter(e.detail.category);
    window.addEventListener("lss:filter", onFilter);
    return () => window.removeEventListener("lss:filter", onFilter);
  }, []);
  const [playing, setPlaying] = useState(null);
  const close = useCallback(() => setPlaying(null), []);
  const items = WORK.filter((w) => filter === "All Work" || w.category === filter);
  const showAds = filter === "AI Advertisements";

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".wk-head > *", { autoAlpha: 0, y: 40 }, {
        autoAlpha: 1, y: 0, stagger: 0.1, duration: 1.2, ease: "expo.out",
        scrollTrigger: { trigger: ".wk-head", start: "top 85%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="work" className="relative bg-charcoal py-[16vh]" aria-labelledby="work-title">
      <div className="container-lux">
        <div className="wk-head grid gap-8 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="eyebrow mb-6 flex items-center gap-4"><span className="h-px w-10 bg-gold" aria-hidden="true" />Selected Work</p>
            <h2 id="work-title" className="display text-[clamp(46px,7vw,104px)]">Selected<br /><em className="text-gold">work.</em></h2>
          </div>
          <div className="lg:justify-self-end">
            <p className="max-w-md text-[15px] leading-relaxed text-ivory/60">
              Self-initiated concept work that shows our standard. Concept films are AI-assisted and are not commissioned client
              work — future client commissions will be clearly labelled as such.
            </p>
            <Magnetic className="mt-6">
              <a href={PDF.href} download className="btn btn-ghost border-gold text-gold hover:bg-gold hover:text-ink">
                <Download size={15} aria-hidden="true" /> Portfolio PDF <span className="text-[9px] opacity-70">{PDF.label}</span>
              </a>
            </Magnetic>
          </div>
        </div>

        {/* Category filter */}
        <div className="mt-12 flex flex-wrap gap-2" role="tablist" aria-label="Filter work by category">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={`min-h-[44px] border px-5 text-[11px] uppercase tracking-wide2 transition-colors duration-300 ${
                filter === f ? "border-gold bg-gold text-ink" : "border-line text-ivory/70 hover:border-gold hover:text-gold"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <motion.div layout className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {items.map((w) => <WorkCard key={w.id} w={w} onPlay={setPlaying} />)}
            {showAds && <AdsComingSoon key="ads" />}
          </AnimatePresence>
        </motion.div>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-line pt-10 sm:flex-row sm:items-center">
          <p className="max-w-lg font-serif text-[clamp(24px,2.4vw,34px)] font-light leading-snug">Your brand or property, <em className="text-gold">next in this portfolio.</em></p>
          <Magnetic>
            <a href="#contact" onClick={(e) => onAnchorClick(e, "#contact")} className="btn btn-gold">Start Your Cinematic Project <ArrowUpRight size={15} aria-hidden="true" /></a>
          </Magnetic>
        </div>
      </div>
      <VideoModal project={playing} onClose={close} />
    </section>
  );
}
