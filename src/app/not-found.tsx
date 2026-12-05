import { ArrowRight, Navigation } from "lucide-react";
import { SceneIndex } from "@/components/film/SceneTrack";
import { ButtonLink } from "@/components/ui/Button";
import { business } from "@/data/business";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-night pb-[calc(env(safe-area-inset-bottom)+7rem)] pt-32 text-white md:pb-20">
      <p aria-hidden="true" className="poster pointer-events-none absolute inset-x-0 top-[12%] -z-10 select-none text-center text-[clamp(10rem,44vw,40rem)] leading-none text-white/[0.06]">
        404
      </p>
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-[radial-gradient(60%_60%_at_50%_100%,rgb(242_179_92/0.16),transparent)]" />
      <div className="container-hn">
        <SceneIndex n="404" label="Wrong turn" className="text-white/70" />
        <h1 className="poster mt-5 max-w-[14ch] text-[clamp(3.75rem,10vw,9rem)] text-paint">This road doesn&apos;t lead anywhere.</h1>
        <p className="mt-5 max-w-md text-lg text-white/75">The page you were looking for isn&apos;t here. Let&apos;s get you back on route.</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href="/" variant="light" size="lg" className="h-14 px-7 text-base">
            Back to home <ArrowRight className="size-5" aria-hidden="true" />
          </ButtonLink>
          <ButtonLink href={business.links.directions} variant="ghost" size="lg" className="h-14 px-7 text-base">
            <Navigation className="size-5" aria-hidden="true" /> Get directions
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
