import Image from "next/image";
import { cn } from "@/lib/format";

/** Supplied Highway Nest (Mini) lockup — shown on light surfaces, never recoloured. */
export function Logo({ className, priority = false }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src="/brand/highway-nest-logo.png"
      alt="Highway Nest (Mini) — NHAI's en-route shelter for travellers"
      width={1400}
      height={392}
      priority={priority}
      sizes="(min-width: 640px) 180px, 150px"
      className={cn("h-9 w-auto", className)}
    />
  );
}
