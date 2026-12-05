import { business } from "@/data/business";
import { cn } from "@/lib/format";

/**
 * Original roadside direction sign (Indian national-highway green) carrying
 * only verified facts. Sized in em — set font-size on the parent to scale it.
 */
export function HighwaySign({ className }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label={`Highway sign: ${business.name}, ${business.hours.label.toLowerCase()}, near ${business.highway.landmark} on ${business.highway.code}`}
      className={cn("w-[24em] select-none rounded-[0.9em] bg-sign p-[0.35em] text-white shadow-[0_2.5em_4em_-1.5em_rgb(0_0_0/0.55)]", className)}
    >
      <div className="rounded-[0.65em] border-[0.14em] border-white px-[1.2em] pb-[1em] pt-[0.9em]">
        <div className="flex items-start justify-between gap-[0.8em]">
          <p className="font-poster text-[3.1em] font-extrabold uppercase leading-[0.85]">
            Highway
            <br />
            Nest
          </p>
          <svg viewBox="0 0 48 48" className="mt-[0.2em] w-[3.2em] shrink-0" aria-hidden="true">
            <path d="M14 34 34 14M18 14h16v16" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="mt-[0.9em] flex items-center gap-[0.7em]">
          <span className="rounded-[0.3em] bg-white px-[0.5em] py-[0.15em] font-poster text-[1.35em] font-extrabold leading-none text-sign">{business.highway.code}</span>
          <span className="font-poster text-[1.45em] font-bold uppercase leading-none">{business.highway.landmark}</span>
        </div>
        <div className="mt-[0.9em] flex items-center justify-between gap-[0.6em] border-t-[0.1em] border-white/70 pt-[0.7em] font-poster text-[1.2em] font-bold uppercase leading-none tracking-[0.04em]">
          <span>Coffee · Tea · Snacks</span>
          <span className="rounded-full bg-white px-[0.6em] py-[0.25em] text-sign">24 hrs</span>
        </div>
      </div>
    </div>
  );
}
