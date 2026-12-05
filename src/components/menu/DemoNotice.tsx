import { Info } from "lucide-react";
import { PHOTOS_ARE_PLACEHOLDERS } from "@/data/media";
import { MENU_IS_DEMO } from "@/data/menu";
import { cn } from "@/lib/format";

export function DemoNotice({ className }: { className?: string }) {
  if (!MENU_IS_DEMO) return null;
  return (
    <p className={cn("flex items-start gap-2.5 border-l-2 border-sand-700 py-1 pl-3 text-sm leading-snug text-ink-700", className)}>
      <Info className="mt-0.5 size-4 shrink-0 text-sand-700" aria-hidden="true" />
      <span>
        <strong className="font-semibold">Demo menu.</strong> Items and prices are placeholders until Highway Nest confirms its menu
        {PHOTOS_ARE_PLACEHOLDERS && ", and the photos are stock images"}. Your final bill is confirmed on WhatsApp.
      </span>
    </p>
  );
}
