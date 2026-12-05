import type { Metadata, Viewport } from "next";
import { Big_Shoulders, DM_Sans, Instrument_Serif } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { MobileQuickBar } from "@/components/layout/MobileQuickBar";
import { Navbar } from "@/components/layout/Navbar";
import { Providers } from "@/components/layout/Providers";
import { business, siteUrl } from "@/data/business";
import "./globals.css";

/** Signage-style condensed display face — evokes highway lettering. */
const poster = Big_Shoulders({ variable: "--font-poster-face", subsets: ["latin"], display: "swap", adjustFontFallback: false });
/** Editorial italic accent. */
const serif = Instrument_Serif({ variable: "--font-serif-face", subsets: ["latin"], weight: "400", style: ["normal", "italic"], display: "swap" });
const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Highway Nest — 24/7 Coffee, Tea & Snacks on the Chennai–Kolkata Highway, Kaza",
    template: "%s · Highway Nest",
  },
  description: business.description,
  applicationName: business.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: business.name,
    locale: "en_IN",
    title: "Highway Nest — Your stop between here and wherever you're going",
    description: business.description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Highway Nest — 24/7 roadside cafe near Kaza Toll Plaza",
    description: business.description,
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#050c1a",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: business.name,
  url: siteUrl,
  image: `${siteUrl}/opengraph-image.png`,
  description: business.description,
  priceRange: business.google.priceRange,
  address: {
    "@type": "PostalAddress",
    streetAddress: business.address.street,
    addressLocality: business.address.locality,
    addressRegion: business.address.region,
    postalCode: business.address.postalCode,
    addressCountry: business.address.country,
  },
  geo: { "@type": "GeoCoordinates", latitude: business.geo.lat, longitude: business.geo.lng },
  openingHoursSpecification: business.hours.open24h
    ? [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: "00:00",
          closes: "23:59",
        },
      ]
    : undefined,
  hasMap: business.links.maps,
  servesCuisine: ["Coffee", "Tea", "Snacks"],
  ...(business.contact.phone ? { telephone: `+${business.contact.phone}` } : {}),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${poster.variable} ${serif.variable} ${dmSans.variable}`}>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only z-[100] rounded-full bg-navy-800 px-5 py-3 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Providers>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <MobileQuickBar />
        </Providers>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
