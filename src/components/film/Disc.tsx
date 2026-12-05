import Image from "next/image";
import { cn } from "@/lib/format";

type Props = { src: string; alt: string; className?: string; sizes?: string; position?: string; priority?: boolean };

/** A top-down cup / plate cut into a circle — the film's foreground "object". */
export function Disc({ src, alt, className, sizes = "(min-width: 1024px) 520px, 70vw", position = "50% 50%", priority }: Props) {
  return (
    <div className={cn("relative aspect-square overflow-hidden rounded-full bg-sand-300 shadow-object", className)}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" style={{ objectPosition: position }} />
    </div>
  );
}
