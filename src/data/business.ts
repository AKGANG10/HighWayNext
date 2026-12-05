/**
 * Single source of truth for Highway Nest business facts.
 *
 * Every value here is VERIFIED from the owner-supplied brief / Google Maps listing,
 * except where marked with [VERIFY]. Contact numbers are read from environment
 * variables so nothing is invented: when they are unset, Call / WhatsApp buttons
 * stay hidden across the site.
 */

const digits = (value: string | undefined) => (value ?? "").replace(/\D/g, "");

const LAT = 16.3835719;
const LNG = 80.5321931;

export const business = {
  name: "Highway Nest",
  legalName: "Highway Nest (Mini)",
  category: "Cafe",
  tagline: "Your stop between here and wherever you're going.",
  motto: "Stop. Sip. Sit. Continue.",
  description:
    "A 24-hour roadside cafe for travellers on the Chennai–Kolkata Highway near Kaza Toll Plaza — coffee, tea, snacks, dine-in, drive-through and outdoor seating.",

  address: {
    plusCode: "9GMJ+CVG",
    street: "9GMJ+CVG, Namburu",
    locality: "Kaza",
    region: "Andhra Pradesh",
    postalCode: "522510",
    country: "IN",
    lines: ["9GMJ+CVG", "Namburu, Kaza", "Andhra Pradesh 522510"],
    full: "9GMJ+CVG, Namburu, Kaza, Andhra Pradesh 522510",
  },

  geo: { lat: LAT, lng: LNG },

  highway: {
    name: "Chennai–Kolkata National Highway",
    code: "AH45",
    label: "Chennai–Kolkata Highway (AH45)",
    landmark: "Kaza Toll Plaza",
  },

  hours: {
    open24h: true,
    label: "Open 24 hours",
    short: "24/7",
  },

  /** Services as shown on the Google Maps listing. */
  services: ["Dine-in", "Drive-through"] as const,

  /** Snapshot of the public Google listing (Dec 2026). Shown only on the Visit page. */
  google: {
    rating: 3.8,
    reviewCount: 481,
    priceRange: "₹1–200",
  },

  contact: {
    /** [VERIFY PHONE] Set NEXT_PUBLIC_PHONE_NUMBER (e.g. +9198XXXXXXXX). */
    phone: digits(process.env.NEXT_PUBLIC_PHONE_NUMBER),
    /** [VERIFY WHATSAPP] Set NEXT_PUBLIC_WHATSAPP_NUMBER in international format, digits only. */
    whatsapp: digits(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER),
  },

  links: {
    directions: `https://www.google.com/maps/dir/?api=1&destination=${LAT}%2C${LNG}&travelmode=driving`,
    maps: `https://www.google.com/maps/search/?api=1&query=${LAT}%2C${LNG}`,
    reviews: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      "Highway Nest 9GMJ+CVG Namburu Kaza",
    )}`,
    mapEmbed: `https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1s${LAT},${LNG}!6i16`,
  },

  /** [VERIFY] Add Instagram / Facebook URLs once confirmed. */
  social: [] as { label: string; href: string }[],

  copyrightYear: 2026,
} as const;

export const hasPhone = business.contact.phone.length >= 10;
export const hasWhatsApp = business.contact.whatsapp.length >= 10;

// Explicit URL first; on Vercel, fall back to the project's production domain (no scheme in that variable).
const vercelProduction = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || (vercelProduction ? `https://${vercelProduction}` : "http://localhost:3000")).replace(/\/$/, "");

export const navLinks = [
  { href: "/experience", label: "Experience" },
  { href: "/menu", label: "Menu" },
  { href: "/gallery", label: "Gallery" },
  { href: "/visit", label: "Visit" },
] as const;
