import { Navigation, Plus } from "lucide-react";
import { SceneIndex } from "@/components/film/SceneTrack";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { business } from "@/data/business";
import { faq } from "@/data/faq";

/** Heading and action on the left, a native accordion on the right. */
export function Faq() {
  return (
    <section aria-labelledby="faq" className="bg-cream-50 py-24 sm:py-32">
      <div className="container-hn grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <SceneIndex label="Before you stop" className="text-sand-700" />
          <h2 id="faq" className="poster mt-5 text-[clamp(3.5rem,7vw,7rem)] text-navy-900">
            Good to know.
          </h2>
          <p className="mt-5 max-w-sm text-lg leading-relaxed text-ink-700">Quick answers for travellers planning a break on the highway.</p>
          <ButtonLink href={business.links.directions} variant="primary" size="lg" className="mt-8">
            <Navigation className="size-4" aria-hidden="true" /> Get directions
          </ButtonLink>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-7">
          <ul className="border-b border-navy-900/15">
            {faq.map((item, i) => (
              <li key={item.q} className="border-t border-navy-900/15">
                <details className="group py-6">
                  <summary className="flex cursor-pointer list-none items-start gap-5 text-xl font-semibold leading-snug text-navy-900 marker:hidden sm:text-2xl [&::-webkit-details-marker]:hidden">
                    <span className="pt-1.5 text-sm font-semibold tabular-nums text-sand-700">{String(i + 1).padStart(2, "0")}</span>
                    <span className="flex-1">{item.q}</span>
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-navy-800 text-white transition-transform duration-300 group-open:rotate-45">
                      <Plus className="size-4" aria-hidden="true" />
                    </span>
                  </summary>
                  <p className="mt-3 max-w-2xl pl-10 pr-12 leading-relaxed text-ink-500 sm:text-lg">{item.a}</p>
                </details>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
