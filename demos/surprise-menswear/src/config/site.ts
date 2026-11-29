/**
 * ─────────────────────────────────────────────────────────────
 *  SITE SETTINGS — edit this file to update contact details.
 *  Everything marked `toConfirm` must be checked with the owner
 *  of Surprise The Mens Wear before the site goes live.
 * ─────────────────────────────────────────────────────────────
 */

export const SITE = {
  brand: "SURPRISE",
  presentation: "SURPRISE — THE MEN'S EDIT",
  legalName: "Surprise The Mens Wear",

  address: {
    line1: "Godara Collage, 102, Main Road",
    line2: "H Block, Sri Ganganagar",
    region: "Rajasthan 335001, India",
  },

  /** Text used to find the store on Google Maps (embed + directions). */
  mapsQuery: "Surprise The Mens Wear, Main Road, H Block, Sri Ganganagar, Rajasthan 335001",

  /**
   * PROVISIONAL DEMO CONTACT — taken from the Google listing.
   * An alternative directory number (+91 98281 24194) also exists.
   * Replace both values once the owner confirms the correct number.
   */
  phone: {
    display: "+91 96100 66999",
    tel: "+919610066999",
    toConfirm: true,
  },

  whatsapp: {
    /** Digits only, with country code, no "+" or spaces. */
    number: "919610066999",
    message:
      "Hello! I am interested in exploring the collection at Surprise The Mens Wear. Please share more details.",
    toConfirm: true,
  },

  /** Opening hours are NOT published until the owner confirms them. */
  hours: null as string | null,

  /** Social links — leave as null until the owner shares real URLs. */
  social: {
    instagram: null as string | null,
    facebook: null as string | null,
  },

  /** Shown in the footer and demo notices. */
  isConceptDemo: true,
} as const;

export const waLink = (message: string = SITE.whatsapp.message) =>
  `https://wa.me/${SITE.whatsapp.number}?text=${encodeURIComponent(message)}`;

export const telLink = () => `tel:${SITE.phone.tel}`;

export const mapsEmbedUrl = () =>
  `https://www.google.com/maps?q=${encodeURIComponent(SITE.mapsQuery)}&output=embed`;

export const directionsUrl = () =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(SITE.mapsQuery)}`;

export const NAV_LINKS = [
  { label: "Home", href: "#top" },
  { label: "New Arrivals", href: "#new-arrivals" },
  { label: "Shop", href: "#collections" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#visit" },
] as const;
