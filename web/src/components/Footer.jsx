import { Instagram, Mail, MessageCircle } from "lucide-react";
import { EMAIL, FOOTER_NAV, INSTAGRAM_HANDLE, PDF, SITE_URL, WHATSAPP_DISPLAY, whatsappLink } from "../data/content";
import { onAnchorClick } from "./Header";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-[#0b0b0b] pt-20 pb-8">
      <div className="container-lux">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-4">
              <img src="assets/logo/lss-monogram-320.png" alt="Luxury Stay Studio monogram" width="320" height="320" loading="lazy" className="h-[60px] w-[60px] shrink-0 sm:h-[72px] sm:w-[72px]" />
              <p className="font-serif text-[18px] tracking-[0.14em] text-ivory sm:text-[22px] sm:tracking-[0.22em]">LUXURY STAY STUDIO</p>
            </div>
            <p className="mt-6 text-[11px] uppercase tracking-luxe text-gold">AI Creative &amp; Digital Agency</p>
            <p className="mt-3 font-serif text-2xl uppercase tracking-[0.08em] text-ivory/80">We Create. We Design. <em className="normal-case tracking-normal text-gold">We Elevate Brands.</em></p>
            <p className="mt-4 max-w-sm text-[13px] leading-relaxed text-ivory/45">AI advertisements · Website design &amp; development · Property cinematics. Remote-first, working internationally.</p>
          </div>
          <nav className="md:col-span-3" aria-label="Footer navigation">
            <p className="eyebrow mb-5">Explore</p>
            <ul className="space-y-2 text-[15px]">
              {FOOTER_NAV.map((n) => (
                <li key={n.href}><a href={n.href} onClick={(e) => onAnchorClick(e, n.href)} className="text-ivory/60 transition-colors hover:text-gold">{n.label}</a></li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-4">
            <p className="eyebrow mb-5">Contact</p>
            <ul className="space-y-3 text-[15px] text-ivory/70">
              <li><a href={`mailto:${EMAIL}`} className="flex items-center gap-3 break-all hover:text-gold"><Mail size={16} className="shrink-0 text-gold" aria-hidden="true" />{EMAIL}</a></li>
              <li><a href={whatsappLink()} target="_blank" rel="noopener" className="flex items-center gap-3 hover:text-gold"><MessageCircle size={16} className="text-gold" aria-hidden="true" />WhatsApp {WHATSAPP_DISPLAY}</a></li>
              {INSTAGRAM_HANDLE && (
                <li><a href={`https://instagram.com/${INSTAGRAM_HANDLE}`} target="_blank" rel="noopener" className="flex items-center gap-3 hover:text-gold"><Instagram size={16} className="text-gold" aria-hidden="true" />@{INSTAGRAM_HANDLE}</a></li>
              )}
              <li><a href={SITE_URL} className="hover:text-gold">Website: Luxury Stay Studio</a></li>
              <li><a href={PDF.href} download className="text-gold underline-offset-4 hover:underline">Download Portfolio PDF</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-3 border-t border-line pt-6 text-[12px] text-ivory/40 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} Luxury Stay Studio · AI Creative &amp; Digital Agency · <a href="privacy.html" className="hover:text-gold">Privacy Policy</a> · <a href="terms.html" className="hover:text-gold">Terms of Service</a></p>
          <p>The Art of Escape and Villa in Motion are AI-assisted concept projects, not commissioned client work. Site imagery comes from these concept films and the studio's own website.</p>
          <a href="#home" onClick={(e) => onAnchorClick(e, "#home")} className="uppercase tracking-wide2 text-gold">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
