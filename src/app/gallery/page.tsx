import type { Metadata } from "next";
import { FinalCTA } from "@/components/home/FinalCTA";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { PageHero } from "@/components/ui/PageHero";
import { gallery } from "@/data/gallery";
import { PHOTOS_ARE_PLACEHOLDERS } from "@/data/media";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Day, evening and night at Highway Nest — the roadside cafe on the Chennai–Kolkata Highway near Kaza Toll Plaza.",
  alternates: { canonical: "/gallery" },
  openGraph: { url: "/gallery", title: "Highway Nest Gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="A stop worth remembering."
        description={
          <>
            <p>Roadside chai, outdoor tables, amber evenings and the highway after dark. Tap any photo to view it full screen.</p>
            {PHOTOS_ARE_PLACEHOLDERS && (
              <p className="mt-3 text-sm text-ink-400">These are free stock photos used as placeholders. Highway Nest&apos;s own photos will replace them.</p>
            )}
          </>
        }
      />
      <section aria-label="Photos" className="overflow-hidden bg-cream-50 pb-24 pt-12 sm:pt-16 lg:pb-64">
        <div className="container-hn">
          <GalleryGrid items={gallery} />
        </div>
      </section>
      <FinalCTA title="Now see it in person." secondary={{ href: "/visit", label: "Plan your visit" }} />
    </>
  );
}
