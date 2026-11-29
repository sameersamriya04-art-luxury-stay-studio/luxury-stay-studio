import { useEffect, useRef } from "react";
import { gsap } from "gsap";

/**
 * Desktop-only trailing cursor ring. The native cursor stays visible,
 * so it never hides focus or pointer position. Hidden for touch devices
 * and when reduced motion is preferred.
 */
export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!mq.matches || !ring.current || !dot.current) return;
    const r = ring.current;
    const d = dot.current;
    r.style.display = d.style.display = "block";
    gsap.set([r, d], { opacity: 0 });
    let shown = false;
    const rx = gsap.quickTo(r, "x", { duration: 0.45, ease: "power3" });
    const ry = gsap.quickTo(r, "y", { duration: 0.45, ease: "power3" });
    const dx = gsap.quickTo(d, "x", { duration: 0.08 });
    const dy = gsap.quickTo(d, "y", { duration: 0.08 });
    const move = (e: PointerEvent) => {
      if (!shown) {
        shown = true;
        gsap.set([r, d], { x: e.clientX, y: e.clientY });
        gsap.to([r, d], { opacity: 1, duration: 0.3 });
      }
      rx(e.clientX);
      ry(e.clientY);
      dx(e.clientX);
      dy(e.clientY);
      const t = e.target as HTMLElement;
      const hot = !!t.closest("a, button, [role='button'], select, label, input[type='checkbox']");
      const view = !!t.closest("[data-cursor='view']");
      r.dataset.state = view ? "view" : hot ? "hot" : "";
    };
    const leave = () => gsap.to([r, d], { opacity: 0, duration: 0.3 });
    const enter = () => gsap.to([r, d], { opacity: 1, duration: 0.3 });
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    document.addEventListener("pointerenter", enter);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      document.removeEventListener("pointerenter", enter);
    };
  }, []);

  return (
    <>
      <div
        ref={ring}
        aria-hidden="true"
        className="cursor-ring pointer-events-none fixed left-0 top-0 z-[300] hidden"
      >
        <span className="block h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/70 transition-[width,height,background-color,border-color] duration-300 ease-lux" />
        <span className="cursor-label label pointer-events-none absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 text-[0.55rem] text-ink opacity-0 transition-opacity duration-300">
          View
        </span>
      </div>
      <div ref={dot} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[300] hidden">
        <span className="block h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold" />
      </div>
      <style>{`
        .cursor-ring[data-state="hot"] > span:first-child { width: 3.5rem; height: 3.5rem; background: rgba(198,164,106,0.12); }
        .cursor-ring[data-state="view"] > span:first-child { width: 4.75rem; height: 4.75rem; background: #C6A46A; border-color: #C6A46A; }
        .cursor-ring[data-state="view"] .cursor-label { opacity: 1; }
      `}</style>
    </>
  );
}
