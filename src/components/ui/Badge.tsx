import { business } from "@/data/business";
import { cn } from "@/lib/format";

export function OpenBadge({ tone = "light", className, label = business.hours.label }: { tone?: "dark" | "light"; className?: string; label?: string }) {
  if (!business.hours.open24h) return null;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold",
        tone === "dark" ? "bg-white/10 text-white ring-1 ring-inset ring-white/20" : "bg-leaf-50 text-leaf-800 ring-1 ring-inset ring-leaf-700/15",
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-leaf-500" aria-hidden="true" />
      {label}
    </span>
  );
}

export function DemoTag({ className }: { className?: string }) {
  return <span className={cn("rounded bg-sand-100 px-1.5 py-0.5 text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-sand-700", className)}>Demo</span>;
}

