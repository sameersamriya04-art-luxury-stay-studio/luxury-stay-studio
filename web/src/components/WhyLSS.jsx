import { useEffect, useRef } from "react";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { gsap } from "../lib/smooth";
import { prefersReducedMotion } from "../lib/env";
import { EMAIL, WHATSAPP_DISPLAY, WHY, whatsappLink } from "../data/content";
import Img from "./Img";
import Magnetic from "./Magnetic";
import { onAnchorClick } from "./Header";

export default function WhyLSS() {
  const root = useRef(null);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".why-item", { autoAlpha: 0, y: 50 }, {
        autoAlpha: 1, y: 0, stagger: 0.08, duration: 1.2, ease: "expo.out",
        scrollTrigger: { trigger: ".why-grid", start: "top 85%" },
      });
      gsap.fromTo(".founder > *", { autoAlpha: 0, y: 40 }, {
        autoAlpha: 1, y: 0, stagger: 0.1, duration: 1.2, ease: "expo.out",
        scrollTrigger: { trigger: ".founder", start: "top 80%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="about" className="bg-charcoal py-[16vh]" aria-labelledby="why-title">
      <div className="container-lux">
        <p className="eyebrow mb-6 flex items-center gap-4"><span className="h-px w-10 bg-gold" aria-hidden="true" />About LSS</p>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <h2 id="why-title" className="display text-[clamp(42px,6vw,92px)] uppercase lg:col-span-7">Creative thinking. <em className="normal-case text-gold">Intelligent execution.</em></h2>
          <div className="space-y-4 text-[16px] leading-relaxed text-ivory/70 lg:col-span-5">
            <p>Luxury Stay Studio is an independent AI-powered creative and digital agency focused on helping businesses communicate, present and grow through premium digital experiences.</p>
            <p>We combine creative direction, AI-assisted production and modern web technologies to create compelling visual content and digital platforms for brands worldwide.</p>
          </div>
        </div>
        <p className="mt-20 text-[11px] uppercase tracking-luxe text-gold">Why choose LSS</p>

        <ul className="why-grid mt-6 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map((w, i) => (
            <li key={w.title} className="why-item bg-charcoal p-8 lg:p-10">
              <span className="font-serif text-xl italic text-gold">0{i + 1}</span>
              <h3 className="mt-5 font-serif text-[26px] font-light leading-tight">{w.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ivory/65">{w.text}</p>
            </li>
          ))}
        </ul>

        {/* About / founder — no invented credentials. Add a founder name/photo here when ready. */}
        <div className="founder mt-24 grid items-center gap-12 lg:grid-cols-12">
          <figure className="relative overflow-hidden lg:col-span-5">
            <Img name="aoe-stone" sizes="(min-width: 1024px) 40vw, 100vw" alt="Golden-hour stone villa with arched windows — still from The Art of Escape" className="aspect-[4/5] w-full object-cover" />
            <figcaption className="absolute bottom-3 right-3 text-[10px] uppercase tracking-wide2 text-ivory/50">AI-assisted concept still</figcaption>
          </figure>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="eyebrow">About the Studio</p>
            <h3 className="mt-4 font-serif text-[clamp(32px,3.4vw,52px)] font-light leading-tight">Independent. Remote-first. <em className="text-gold">Direct.</em></h3>
            <div className="mt-6 space-y-4 text-[16px] leading-relaxed text-ivory/70">
              <p>We work with brands, businesses and hospitality owners internationally — fully remotely, by email, WhatsApp and video call.</p>
              <p>We combine AI-assisted production with human creative direction, editing, sound design and web craft — and we are open about which parts of a piece are AI-generated.</p>
              <p>When you work with LSS, you communicate directly with the studio from first message to final delivery.</p>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Magnetic>
                <a href="#contact" onClick={(e) => onAnchorClick(e, "#contact")} className="btn btn-gold w-full sm:w-auto">Start a Project <ArrowUpRight size={15} aria-hidden="true" /></a>
              </Magnetic>
              <a href={whatsappLink()} target="_blank" rel="noopener" className="btn btn-ghost w-full sm:w-auto"><MessageCircle size={15} aria-hidden="true" /> WhatsApp the Studio</a>
            </div>
            <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-ivory/55">
              <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 hover:text-gold"><Mail size={14} className="text-gold" aria-hidden="true" />{EMAIL}</a>
              <span className="inline-flex items-center gap-2"><MessageCircle size={14} className="text-gold" aria-hidden="true" />{WHATSAPP_DISPLAY}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
