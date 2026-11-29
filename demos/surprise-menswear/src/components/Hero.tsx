import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, MapPin } from "lucide-react";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "../lib/scroll";
import HangerFallback from "../three/HangerFallback";
import type { PointerRef } from "../three/HangerScene";
import ErrorBoundary from "./ErrorBoundary";
import Img from "./Img";

gsap.registerPlugin(ScrollTrigger);
const HangerScene = lazy(() => import("../three/HangerScene"));

/** Real-time 3D only where it makes sense: wide screens, WebGL, enough memory, motion allowed. */
function canUse3D() {
  if (prefersReducedMotion() || window.innerWidth < 768) return false;
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  if (mem !== undefined && mem < 4) return false;
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

const EASE = [0.22, 1, 0.36, 1] as const;
const LINES = [
  { text: "Dress", gold: false },
  { text: "Beyond", gold: false },
  { text: "Ordinary.", gold: true },
];

export default function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null);
  const pointer = useRef<PointerRef>({ x: 0, y: 0 });
  const [use3D, setUse3D] = useState(false);
  const [inView, setInView] = useState(true);

  useEffect(() => setUse3D(canUse3D()), []);

  // Pause 3D rendering when the hero is off-screen
  useEffect(() => {
    if (!root.current) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: "100px" });
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  // Pointer parallax + scroll depth
  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const imgX = gsap.quickTo("[data-hero-img]", "x", { duration: 1.2, ease: "power3" });
      const imgY = gsap.quickTo("[data-hero-img]", "y", { duration: 1.2, ease: "power3" });
      const glowX = gsap.quickTo("[data-hero-glow]", "x", { duration: 2, ease: "power3" });
      const glowY = gsap.quickTo("[data-hero-glow]", "y", { duration: 2, ease: "power3" });
      const onMove = (e: PointerEvent) => {
        const x = (e.clientX / window.innerWidth) * 2 - 1;
        const y = (e.clientY / window.innerHeight) * 2 - 1;
        pointer.current = { x, y };
        imgX(x * -14);
        imgY(y * -10);
        glowX(x * 60);
        glowY(y * 40);
      };
      el.addEventListener("pointermove", onMove);

      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true } });
      tl.to("[data-hero-frame]", { yPercent: 14, scale: 1.08, ease: "none" }, 0)
        .to("[data-hero-copy]", { yPercent: -18, opacity: 0, ease: "none" }, 0)
        .to("[data-hero-meta]", { opacity: 0, ease: "none" }, 0)
        .to("[data-hero-shade]", { opacity: 1, ease: "none" }, 0);
      return () => el.removeEventListener("pointermove", onMove);
    }, el);
    return () => ctx.revert();
  }, []);

  const show = ready ? "show" : "hide";

  // Flat SVG hanger: used on phones, with reduced motion, or if WebGL fails at runtime
  const flatHanger = (
    <motion.div
      className="absolute right-[3%] top-[9%] w-[30vw] max-w-[260px] md:right-[34%] md:top-[16%] md:w-[24vw]"
      initial={{ opacity: 0, y: 30 }}
      animate={ready ? { opacity: 0.9, y: 0 } : undefined}
      transition={{ delay: 0.9, duration: 1.4, ease: EASE }}
    >
      <HangerFallback className="floaty w-full drop-shadow-[0_20px_40px_rgba(198,164,106,0.25)]" />
    </motion.div>
  );

  return (
    <section ref={root} id="top" aria-label="Introduction" className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink">
      {/* Ambient animated lighting */}
      <div data-hero-glow className="pointer-events-none absolute -left-[20%] top-[-10%] -z-10 h-[80vmax] w-[80vmax] rounded-full bg-[radial-gradient(circle,rgba(198,164,106,0.20),transparent_60%)] blur-2xl" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-[radial-gradient(ellipse_at_bottom,rgba(198,164,106,0.08),transparent_70%)]" />

      {/* Model photograph */}
      <div data-hero-frame className="absolute inset-0 -z-10 md:left-auto md:right-0 md:w-[52%] lg:w-[46%]">
        <motion.div
          className="relative h-full w-full overflow-hidden"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={ready ? { clipPath: "inset(0 0 0% 0)" } : undefined}
          transition={{ duration: 1.6, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div data-hero-img className="absolute -inset-6" initial={{ scale: 1.25 }} animate={ready ? { scale: 1 } : undefined} transition={{ duration: 2.4, ease: EASE }}>
            <Img
              name="hero"
              priority
              alt="Model in a black blazer, black shirt and round sunglasses under dramatic low light"
              sizes="(min-width: 1024px) 46vw, (min-width: 768px) 52vw, 100vw"
              className="block h-full w-full"
              imgClassName="h-full w-full object-cover object-[50%_18%]"
              width={1600}
              height={2400}
            />
          </motion.div>
          {/* light sweep */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden mix-blend-soft-light">
            <div className="light-sweep absolute -top-1/4 left-0 h-[150%] w-1/3 bg-gradient-to-r from-transparent via-[#ffe8c2]/60 to-transparent" />
          </div>
        </motion.div>
        {/* Fade the photo into the page */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/10 md:bg-gradient-to-r md:from-ink md:via-ink/30 md:to-transparent max-md:via-ink/70" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
        <div data-hero-shade className="pointer-events-none absolute inset-0 bg-ink opacity-0" />
      </div>

      {/* 3D floating object */}
      <div className="pointer-events-none absolute inset-0 z-10">
        {use3D ? (
          <ErrorBoundary name="3D hanger" fallback={flatHanger}>
            <Suspense fallback={null}>{ready && <HangerScene pointer={pointer} active={inView} />}</Suspense>
          </ErrorBoundary>
        ) : (
          flatHanger
        )}
      </div>

      {/* Copy */}
      <div data-hero-copy className="container-lux relative z-20 flex flex-1 flex-col justify-end pb-28 pt-28 md:justify-center md:pb-24">
        <motion.p
          className="label flex items-center gap-3 text-gold"
          initial={{ opacity: 0, x: -20 }}
          animate={show === "show" ? { opacity: 1, x: 0 } : undefined}
          transition={{ delay: 0.5, duration: 1, ease: EASE }}
        >
          <span className="h-px w-10 bg-gold" aria-hidden="true" />
          The Men's Edit · Sri Ganganagar
        </motion.p>

        <h1 className="display mt-6 text-[17vw] leading-[0.86] text-ivory sm:text-[14vw] md:text-[9.4vw] lg:text-[8.6vw] 2xl:text-[150px]">
          {LINES.map((l, i) => (
            <span key={l.text} className="mask-line">
              <motion.span
                className={`block ${l.gold ? "text-gold" : ""}`}
                initial={{ y: "110%", rotate: 4 }}
                animate={ready ? { y: "0%", rotate: 0 } : undefined}
                transition={{ delay: 0.35 + i * 0.12, duration: 1.2, ease: EASE }}
              >
                {l.text}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="mt-6 max-w-md text-base leading-relaxed text-ivory/75 md:mt-8 md:text-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ delay: 0.85, duration: 1, ease: EASE }}
        >
          Discover your style. Define your presence.
        </motion.p>

        <motion.div
          className="mt-8 flex flex-col gap-3 sm:flex-row md:mt-10"
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ delay: 1, duration: 1, ease: EASE }}
        >
          <a href="#collections" className="btn-gold group">
            <span>Explore Collection</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
          </a>
          <a href="#visit" className="btn-ghost group">
            <MapPin className="h-4 w-4" />
            <span>Visit Our Store</span>
          </a>
        </motion.div>
      </div>

      {/* Bottom meta */}
      <motion.div
        data-hero-meta
        className="container-lux absolute inset-x-0 bottom-0 z-20 flex items-end justify-between pb-6"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ delay: 1.3, duration: 1 }}
      >
        <a href="#collections" className="label group hidden items-center gap-3 text-ivory/60 hover:text-ivory md:flex" aria-label="Scroll to collections">
          <span className="relative block h-10 w-px overflow-hidden bg-white/15">
            <span className="scroll-cue absolute inset-0 bg-gold" />
          </span>
          Scroll
          <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
        </a>
        <span className="demo-tag hidden md:inline-flex">Concept website demo</span>
        <span className="w-24" aria-hidden="true" />
      </motion.div>
    </section>
  );
}
