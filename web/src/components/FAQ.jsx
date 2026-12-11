import { useState } from "react";
import { Plus } from "lucide-react";
import { FAQ as ITEMS } from "../data/content";
import { onAnchorClick } from "./Header";

export default function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="bg-charcoal py-[16vh]" aria-labelledby="faq-title">
      <div className="container-lux grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow mb-6 flex items-center gap-4"><span className="h-px w-10 bg-gold" aria-hidden="true" />FAQ</p>
          <h2 id="faq-title" className="display text-[clamp(44px,5.6vw,84px)]">Good <em className="text-gold">questions.</em></h2>
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-ivory/60">
            Something else on your mind? <a href="#contact" onClick={(e) => onAnchorClick(e, "#contact")} className="text-gold underline underline-offset-4">Ask us directly</a>.
          </p>
        </div>
        <div className="lg:col-span-8">
          {ITEMS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex min-h-[64px] w-full items-center justify-between gap-6 py-5 text-left font-serif text-[clamp(20px,1.8vw,26px)] font-light transition-colors hover:text-gold"
                  >
                    {f.q}
                    <Plus size={20} className={`shrink-0 text-gold transition-transform duration-500 ${isOpen ? "rotate-45" : ""}`} aria-hidden="true" />
                  </button>
                </h3>
                <div
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  className="grid transition-[grid-template-rows] duration-500 ease-luxe"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-6 text-[15px] leading-relaxed text-ivory/65">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
