import { MapPin, Phone } from "lucide-react";
import { NAV_LINKS, SITE, telLink, waLink } from "../config/site";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "./icons";
import Logo from "./Logo";

export default function Footer() {
  const year = new Date().getFullYear();
  const socials = [
    { name: "Instagram", url: SITE.social.instagram, Icon: InstagramIcon },
    { name: "Facebook", url: SITE.social.facebook, Icon: FacebookIcon },
  ];
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.07] bg-ink pt-20">
      <div className="container-lux">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-mute">
              Menswear for everyday and occasion — casual wear, shirts, tees, ethnic wear and accessories. Find us on Main Road, H Block, Sri Ganganagar.
            </p>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-gold mt-8">
              <WhatsAppIcon className="h-4 w-4" />
              <span>Enquire on WhatsApp</span>
            </a>
          </div>

          <nav className="lg:col-span-2 lg:col-start-6" aria-label="Footer">
            <p className="label text-gold">Explore</p>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="link-underline text-sm text-ivory/80 hover:text-ivory">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="label text-gold">Visit</p>
            <p className="mt-5 flex gap-3 text-sm leading-relaxed text-ivory/80">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>
                {SITE.address.line1}, {SITE.address.line2}, {SITE.address.region}
              </span>
            </p>
            <p className="mt-4 flex gap-3 text-sm text-ivory/80">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <a href={telLink()} className="link-underline">
                {SITE.phone.display}
              </a>
            </p>
            <p className="mt-4 flex gap-3 text-sm text-ivory/80">
              <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="link-underline">
                WhatsApp {SITE.phone.display}
              </a>
            </p>
            <p className="label mt-3 text-[0.55rem] text-mute/70">Demo contact · to be confirmed</p>
          </div>

          <div className="lg:col-span-2">
            <p className="label text-gold">Follow</p>
            <ul className="mt-5 space-y-3">
              {socials.map(({ name, url, Icon }) => (
                <li key={name}>
                  {url ? (
                    <a href={url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-ivory/80 hover:text-gold">
                      <Icon /> {name}
                    </a>
                  ) : (
                    <span className="flex items-start gap-3 text-sm text-mute/70">
                      <Icon className="mt-0.5 h-4 w-4" />
                      <span>
                        {name}
                        <span className="block text-[0.65rem]">Link to be added by the store</span>
                      </span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="display pointer-events-none mt-20 select-none whitespace-nowrap text-center text-[21vw] leading-[0.8] text-outline lg:text-[19vw]" aria-hidden="true">
          Surprise
        </p>

        <div className="flex flex-col gap-3 border-t border-white/[0.07] py-8 text-xs text-mute md:flex-row md:items-center md:justify-between">
          <p>© {year} {SITE.legalName}. All rights reserved.</p>
          <p className="max-w-xl md:text-right">
            Concept website demo — not an official or owner-approved website. Products, prices and contact details are placeholders pending confirmation.
            Photography: Unsplash (representative).
          </p>
        </div>
      </div>
    </footer>
  );
}
