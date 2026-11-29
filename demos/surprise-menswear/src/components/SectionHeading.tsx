import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface Props {
  index: string;
  eyebrow: string;
  title: string[];
  goldLine?: number;
  children?: ReactNode;
  id?: string;
  align?: "left" | "split";
}

const EASE = [0.22, 1, 0.36, 1] as const;

/** Eyebrow + large masked headline that reveals line by line on scroll. */
export default function SectionHeading({ index, eyebrow, title, goldLine, children, id, align = "split" }: Props) {
  return (
    <div className={`grid gap-8 ${align === "split" ? "lg:grid-cols-12 lg:items-end" : ""}`}>
      <div className={align === "split" ? "lg:col-span-7" : ""}>
        <motion.p
          className="label flex items-center gap-3 text-gold"
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <span className="text-ivory/50">{index}</span>
          <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
          {eyebrow}
        </motion.p>
        <h2 id={id} className="display mt-5 text-[12.5vw] text-ivory sm:text-7xl lg:text-[5.6rem] xl:text-[6.4rem]">
          {title.map((line, i) => (
            <span key={line} className="mask-line">
              <motion.span
                className={`block ${goldLine === i ? "text-gold" : ""}`}
                initial={{ y: "110%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ delay: i * 0.1, duration: 1.1, ease: EASE }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h2>
      </div>
      {children && (
        <motion.div
          className={align === "split" ? "lg:col-span-4 lg:col-start-9" : "max-w-xl"}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ delay: 0.25, duration: 1, ease: EASE }}
        >
          {children}
        </motion.div>
      )}
    </div>
  );
}
