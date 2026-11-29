import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { imgSrc } from "../lib/img";
import { prefersReducedMotion } from "../lib/scroll";

/** Brief branded intro: waits for fonts + hero image (max ~2.2s), then lifts like a curtain. */
export default function Loader({ onDone }: { onDone: () => void }) {
  const [show, setShow] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = prefersReducedMotion();
    const minTime = reduced ? 0 : 1100;
    const start = performance.now();
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      setProgress(1);
      const wait = Math.max(0, minTime - (performance.now() - start));
      window.setTimeout(() => setShow(false), wait + (reduced ? 0 : 250));
    };
    const img = new Image();
    const tasks: Promise<unknown>[] = [
      new Promise((r) => {
        img.onload = img.onerror = r;
        img.src = imgSrc("hero", window.innerWidth > 900);
      }).then(() => setProgress((p) => Math.max(p, 0.6))),
      (document.fonts?.ready ?? Promise.resolve()).then(() => setProgress((p) => Math.max(p, 0.35))),
    ];
    Promise.all(tasks).then(finish);
    const cap = window.setTimeout(finish, 2200);
    return () => window.clearTimeout(cap);
  }, []);

  return (
    <AnimatePresence onExitComplete={onDone}>
      {show && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-ink"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          role="status"
          aria-label="Loading SURPRISE — The Men's Edit"
        >
          <div className="overflow-hidden">
            <motion.p
              className="display text-[13vw] text-ivory sm:text-7xl md:text-8xl"
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              Surprise
            </motion.p>
          </div>
          <motion.p
            className="label mt-4 text-gold"
            initial={{ opacity: 0, letterSpacing: "0.6em" }}
            animate={{ opacity: 1, letterSpacing: "0.32em" }}
            transition={{ delay: 0.3, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          >
            The Men's Edit
          </motion.p>
          <div className="absolute bottom-12 left-1/2 h-px w-40 -translate-x-1/2 bg-white/10">
            <motion.div className="h-full origin-left bg-gold" animate={{ scaleX: progress }} transition={{ duration: 0.6, ease: "easeOut" }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
