import { business } from "@/data/business";
import { cn } from "@/lib/format";

const steps = [
  { label: business.highway.code, note: business.highway.label },
  { label: business.highway.landmark, note: "Nearby landmark" },
  { label: business.name, note: business.address.plusCode, highlight: true },
  { label: "Your break", note: "Coffee · Tea · Snacks" },
  { label: "Back on the road", note: "Refreshed" },
];

/** The trip drawn as a strip of road with stops. Conceptual: no distances or turns implied. */
export function RouteSteps({ className }: { className?: string }) {
  return (
    <ol className={cn("relative grid gap-8 lg:grid-cols-5 lg:gap-6", className)} aria-label="Getting to Highway Nest">
      {/* asphalt with a dashed centre line — vertical on phones, horizontal on desktop */}
      <span aria-hidden="true" className="absolute bottom-1 left-[0.45rem] top-1 w-2.5 rounded-full bg-asphalt lg:hidden">
        <span className="absolute inset-y-2 left-1/2 w-0.5 -translate-x-1/2 bg-[repeating-linear-gradient(to_bottom,#f4efe6_0_10px,transparent_10px_20px)]" />
      </span>
      <span aria-hidden="true" className="absolute inset-x-0 top-[0.45rem] hidden h-2.5 rounded-full bg-asphalt lg:block">
        <span className="absolute inset-x-2 top-1/2 h-0.5 -translate-y-1/2 bg-[repeating-linear-gradient(to_right,#f4efe6_0_14px,transparent_14px_28px)]" />
      </span>
      {steps.map(({ label, note, highlight }) => (
        <li key={label} className="relative pl-11 lg:pl-0 lg:pt-12">
          <span
            aria-hidden="true"
            className={cn("absolute left-0 top-0 grid size-[1.4rem] place-items-center rounded-full border-4 border-cream-50", highlight ? "bg-sign" : "bg-sand-700")}
          />
          <span className={cn("poster block text-[1.9rem] leading-none", highlight ? "text-sign" : "text-navy-900")}>{label}</span>
          <span className="mt-1.5 block text-sm text-ink-500">{note}</span>
        </li>
      ))}
    </ol>
  );
}
