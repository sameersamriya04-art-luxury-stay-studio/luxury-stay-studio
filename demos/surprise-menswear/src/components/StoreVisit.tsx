import { ArrowUpRight, Clock, MapPin, Navigation, Phone } from "lucide-react";
import { motion } from "framer-motion";
import { directionsUrl, mapsEmbedUrl, SITE, telLink, waLink } from "../config/site";
import { WhatsAppIcon } from "./icons";
import Img from "./Img";
import SectionHeading from "./SectionHeading";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function StoreVisit() {
  return (
    <section id="visit" aria-labelledby="visit-title" className="section-y relative overflow-hidden bg-ink">
      <div className="container-lux">
        <SectionHeading id="visit-title" index="06" eyebrow="Visit & Contact" title={["Come See", "the Edit"]} goldLine={1}>
          <p className="text-base leading-relaxed text-mute">The best way to find your fit is in person. Get directions, call ahead, or send a message on WhatsApp.</p>
        </SectionHeading>

        <div className="mt-16 grid gap-6 lg:mt-20 lg:grid-cols-12 lg:gap-8">
          {/* Details card */}
          <motion.div
            className="relative flex flex-col overflow-hidden border border-white/10 bg-coal p-6 sm:p-10 lg:col-span-5"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 1, ease: EASE }}
          >
            <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(198,164,106,0.18),transparent_70%)]" />
            <p className="label text-gold">The Store</p>
            <h3 className="display-tight mt-3 text-3xl text-ivory sm:text-4xl">{SITE.legalName}</h3>

            <address className="mt-8 flex gap-4 not-italic leading-relaxed text-ivory/85">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold" strokeWidth={1.6} />
              <span>
                {SITE.address.line1},
                <br />
                {SITE.address.line2},
                <br />
                {SITE.address.region}
              </span>
            </address>

            <div className="mt-6 flex gap-4 text-ivory/85">
              <Phone className="mt-1 h-5 w-5 shrink-0 text-gold" strokeWidth={1.6} />
              <div>
                <a href={telLink()} className="link-underline text-lg">
                  {SITE.phone.display}
                </a>
                {SITE.phone.toConfirm && <p className="label mt-1 text-[0.55rem] text-mute">Provisional demo contact · to be confirmed</p>}
              </div>
            </div>

            <div className="mt-6 flex gap-4 text-ivory/85">
              <Clock className="mt-1 h-5 w-5 shrink-0 text-gold" strokeWidth={1.6} />
              <p className={SITE.hours ? "" : "text-mute"}>{SITE.hours ?? "Opening hours — to be confirmed with the store before publishing."}</p>
            </div>

            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              <a href={directionsUrl()} target="_blank" rel="noopener noreferrer" className="btn-gold sm:col-span-2">
                <Navigation className="h-4 w-4" />
                <span>Get Directions</span>
              </a>
              <a href={telLink()} className="btn-ghost">
                <Phone className="h-4 w-4" />
                <span>Call Store</span>
              </a>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                <WhatsAppIcon className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </motion.div>

          {/* Map + image */}
          <div className="grid gap-6 lg:col-span-7">
            <motion.div
              className="relative min-h-[340px] overflow-hidden border border-white/10 bg-coal sm:min-h-[420px]"
              initial={{ clipPath: "inset(10% 10% 10% 10%)", opacity: 0 }}
              whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 1.3, ease: EASE }}
            >
              <iframe
                title={`Map showing ${SITE.legalName}, H Block, Sri Ganganagar`}
                src={mapsEmbedUrl()}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0 [filter:grayscale(1)_invert(0.92)_contrast(0.9)_sepia(0.25)]"
                allowFullScreen
              />
              <a
                href={directionsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="label absolute bottom-4 left-4 inline-flex items-center gap-2 bg-ink/90 px-4 py-3 text-ivory backdrop-blur hover:text-gold"
              >
                Open in Google Maps <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </motion.div>
            <div className="relative hidden aspect-[21/9] overflow-hidden sm:block">
              <Img name="store-1" alt="Bright menswear boutique with garment rails and pendant lights (representative image)" sizes="60vw" className="block h-full w-full" imgClassName="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/30 to-transparent" />
              <p className="absolute bottom-4 left-5 max-w-xs text-sm text-ivory/85">
                Representative interior image — to be replaced with photos of the store.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
