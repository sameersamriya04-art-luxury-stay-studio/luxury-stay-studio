import type Lenis from "lenis";

let lenis: Lenis | null = null;
export const setLenis = (l: Lenis | null) => (lenis = l);
export const getLenis = () => lenis;

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Smoothly scroll to an in-page anchor like "#visit", accounting for the fixed nav. */
export function scrollToHash(hash: string) {
  const target = hash === "#top" ? 0 : document.querySelector<HTMLElement>(hash);
  if (target === null) return;
  if (lenis) {
    lenis.scrollTo(target === 0 ? 0 : target, { offset: target === 0 ? 0 : -64, duration: 1.4 });
  } else {
    const y = target === 0 ? 0 : target.getBoundingClientRect().top + window.scrollY - 64;
    window.scrollTo({ top: y, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }
  if (history.replaceState) history.replaceState(null, "", hash === "#top" ? location.pathname : hash);
  // Move keyboard focus to the section for screen reader / keyboard users
  if (target !== 0) {
    target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  }
}

/** Pause/resume page scrolling while overlays are open. */
export function lockScroll(locked: boolean) {
  if (lenis) (locked ? lenis.stop() : lenis.start());
  document.documentElement.style.overflow = locked ? "hidden" : "";
}
