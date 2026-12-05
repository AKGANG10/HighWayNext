import type { Metadata } from "next";
import { ArrowUpRight, MapPin, Navigation, Star } from "lucide-react";
import { FinalCTA } from "@/components/home/FinalCTA";
import { SceneIndex } from "@/components/film/SceneTrack";
import { Faq } from "@/components/location/Faq";
import { RouteSteps } from "@/components/location/RouteSteps";
import { VisitHero } from "@/components/location/VisitHero";
import { ButtonLink } from "@/components/ui/Button";
import { PhotoReveal, Reveal } from "@/components/ui/Reveal";
import { business } from "@/data/business";
import { verifiedFacilities } from "@/data/facilities";
import { reviewSummary } from "@/data/reviews";

export const metadata: Metadata = {
  title: "Visit — Directions, Hours & Location near Kaza Toll Plaza",
  description: `Highway Nest, ${business.address.full}. On the Chennai–Kolkata Highway (AH45) near Kaza Toll Plaza. Open 24 hours. Dine-in and drive-through.`,
  alternates: { canonical: "/visit" },
  openGraph: { url: "/visit", title: "Visit Highway Nest" },
};

export default function VisitPage() {
  const info = [
    { label: "Hours", value: business.hours.label, note: "Every day" },
    { label: "Dine-in", value: "Available", note: "Take a table" },
    { label: "Drive-through", value: "Available", note: "Collect from the car" },
    { label: "Price range", value: `${business.google.priceRange} per person`, note: "As listed on Google" },
    { label: "Plus code", value: business.address.plusCode, note: `${business.geo.lat.toFixed(5)}° N, ${business.geo.lng.toFixed(5)}° E` },
  ];

  return (
    <>
      <VisitHero />

      {/* Map */}
      <section aria-labelledby="map-heading" className="bg-cream-50 py-24 sm:py-32">
        <div className="container-hn">
          <Reveal innerClassName="flex flex-wrap items-end justify-between gap-6">
            <div>
              <SceneIndex label="Location" className="text-sand-700" />
              <h2 id="map-heading" className="poster mt-5 text-[clamp(3.5rem,8vw,8rem)] text-navy-900">
                Find your nest.
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={business.links.directions} variant="primary" size="lg">
                <Navigation className="size-4" aria-hidden="true" /> Directions
              </ButtonLink>
              <ButtonLink href={business.links.maps} variant="outline" size="lg">
                Open in Google Maps <ArrowUpRight className="size-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </Reveal>

          <PhotoReveal className="relative mt-12 overflow-hidden rounded-[28px] bg-cream-200">
            <iframe
              src={business.links.mapEmbed}
              title={`Map showing ${business.name}, ${business.address.full}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block aspect-[4/5] w-full border-0 sm:aspect-[16/9] lg:aspect-[21/9]"
              allowFullScreen
            />
            <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-3 rounded-full bg-night p-2 pr-5 text-white shadow-lift">
              <span className="grid size-10 place-items-center rounded-full bg-sign">
                <MapPin className="size-5" aria-hidden="true" />
              </span>
              <span className="leading-tight">
                <span className="poster block text-lg leading-none">{business.name}</span>
                <span className="text-xs text-white/70">
                  {business.address.plusCode}, {business.address.locality}
                </span>
              </span>
            </div>
          </PhotoReveal>

          <div className="mt-20 grid gap-16 lg:grid-cols-12">
            <Reveal className="lg:col-span-12">
              <p className="scene-index text-sand-700">Your route</p>
              <RouteSteps className="mt-8" />
            </Reveal>
            <Reveal className="lg:col-span-12">
              <dl className="lg:grid lg:grid-cols-5 lg:gap-6">
                {info.map(({ label, value, note }) => (
                  <div key={label} className="grid grid-cols-[7.5rem_1fr] items-baseline gap-4 border-t border-navy-900/15 py-5 lg:block lg:py-6">
                    <dt className="text-sm font-medium text-ink-500">{label}</dt>
                    <dd className="lg:mt-3">
                      <span className="poster block text-[2rem] leading-none text-navy-900">{value}</span>
                      <span className="mt-1.5 block text-sm text-ink-500">{note}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      {/* On site + Google rating */}
      <section aria-labelledby="visit-facilities" className="bg-cream-100 py-24 sm:py-32">
        <div className="container-hn grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <SceneIndex label="On site" className="text-sand-700" />
            <h2 id="visit-facilities" className="sr-only">
              What you&apos;ll find
            </h2>
            <ul className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              {verifiedFacilities.map((f, i) => (
                <li key={f.id} className="poster flex items-baseline gap-4 text-[clamp(2.75rem,6.4vw,6rem)] text-navy-900">
                  {f.title}
                  {i < verifiedFacilities.length - 1 && (
                    <span aria-hidden="true" className="text-sand-300">
                      /
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4 lg:border-l lg:border-navy-900/15 lg:pl-10">
            <a href={reviewSummary.href} target="_blank" rel="noopener noreferrer" className="group block">
              <span className="scene-index text-sand-700">On Google Maps</span>
              <span className="mt-6 flex items-end gap-4">
                <span className="poster text-[clamp(6rem,11vw,9rem)] leading-[0.8] text-navy-900">{reviewSummary.rating.toFixed(1)}</span>
                <span className="mb-2 flex gap-0.5 text-[#E8A317]" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="size-5" fill={i < Math.round(reviewSummary.rating) ? "currentColor" : "none"} />
                  ))}
                </span>
              </span>
              <span className="mt-4 block text-ink-700">
                <span className="sr-only">Rated {reviewSummary.rating} out of 5 </span>from {reviewSummary.count} Google reviews
              </span>
              <span className="mt-6 inline-flex items-center gap-1.5 border-b-2 border-navy-800 pb-1 text-sm font-semibold text-navy-800">
                Read reviews on Google <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </a>
          </Reveal>
        </div>
      </section>

      <Faq />

      <FinalCTA title="See you on the road." secondary={{ href: "/menu", label: "Explore menu" }} />
    </>
  );
}
