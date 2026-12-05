import { facilityIcons } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SceneIndex } from "@/components/film/SceneTrack";
import { verifiedFacilities } from "@/data/facilities";

/** Facilities as an editorial index: one numbered line each, no cards. */
export function FacilitiesList({ title = "Everything for the break." }: { title?: string }) {
  return (
    <section aria-labelledby="facilities" className="bg-cream-50 py-24 sm:py-32">
      <div className="container-hn grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <SceneIndex label="Facilities" className="text-sand-700" />
              <h2 id="facilities" className="poster mt-5 text-[clamp(3.5rem,7vw,7rem)] text-navy-900">
                {title}
              </h2>
              <p className="mt-5 max-w-sm text-lg leading-relaxed text-ink-700">
                What a traveller needs for a proper break — and nothing that slows you down.
              </p>
            </Reveal>
          </div>
        </div>
        <ol className="lg:col-span-7">
          {verifiedFacilities.map((f, i) => {
            const Icon = facilityIcons[f.icon];
            return (
              <Reveal as="li" key={f.id} delay={0.03 * i}>
                <div className="group grid grid-cols-[2.5rem_1fr_auto] items-start gap-x-4 border-t border-navy-900/15 py-7 sm:grid-cols-[3.5rem_1fr_auto] sm:gap-x-6">
                  <span className="pt-2 text-sm font-semibold tabular-nums text-sand-700">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="poster text-[clamp(2.2rem,4.4vw,3.75rem)] text-navy-900 transition-transform duration-500 group-hover:translate-x-2">{f.title}</h3>
                    <p className="mt-2 max-w-md leading-relaxed text-ink-500">{f.description}</p>
                  </div>
                  <Icon className="mt-2 size-6 text-navy-700 sm:size-7" aria-hidden="true" strokeWidth={1.5} />
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
