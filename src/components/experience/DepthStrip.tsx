"use client";

import { motion, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SceneIndex } from "@/components/film/SceneTrack";
import { usePassage } from "@/components/film/useScene";
import type { GalleryItem } from "@/data/gallery";
import { PHOTOS_ARE_PLACEHOLDERS } from "@/data/media";
import { cn } from "@/lib/format";

// Three planes: far (slow), mid, near (fast). Positions are percentages of the stage.
const planes = [
  { box: "left-0 top-0 w-[54%] lg:left-[3%] lg:top-[6%] lg:w-[34%]", ratio: "aspect-[4/5]", range: ["8svh", "-8svh"], sizes: "(min-width: 1024px) 34vw, 60vw" },
  { box: "right-0 top-[26%] w-[40%] lg:right-[5%] lg:top-[2%] lg:w-[25%]", ratio: "aspect-[3/4]", range: ["28svh", "-28svh"], sizes: "(min-width: 1024px) 25vw, 44vw" },
  { box: "left-[8%] top-[60%] w-[50%] lg:left-[45%] lg:top-[40%] lg:w-[22%]", ratio: "aspect-square", range: ["50svh", "-44svh"], sizes: "(min-width: 1024px) 22vw, 50vw" },
] as const;

/** A few photos hung at different depths; the page scroll separates them. */
export function DepthStrip({ items, title }: { items: GalleryItem[]; title: string }) {
  const [ref, p] = usePassage<HTMLElement>();
  const y0 = useTransform(p, [0, 1], [...planes[0].range]);
  const y1 = useTransform(p, [0, 1], [...planes[1].range]);
  const y2 = useTransform(p, [0, 1], [...planes[2].range]);
  const ys = [y0, y1, y2];

  return (
    <section ref={ref} aria-labelledby="depth-strip" className="overflow-hidden bg-cream-50 pb-16 pt-8 sm:pb-20">
      <div className="container-hn flex flex-wrap items-end justify-between gap-6">
        <div>
          <SceneIndex label="Gallery" className="text-sand-700" />
          <h2 id="depth-strip" className="poster mt-5 text-[clamp(3.25rem,7vw,7rem)] text-navy-900">
            {title}
          </h2>
        </div>
        <Link href="/gallery" className="group inline-flex items-center gap-2 border-b-2 border-navy-800 pb-1 text-sm font-semibold text-navy-800">
          Full gallery <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>

      <ul className="container-hn relative mt-10 h-[175vw] sm:h-[130vw] lg:h-[74svh]">
        {items.slice(0, 3).map((g, i) => (
          <motion.li key={g.id} className={cn("rm-reset absolute", planes[i].box)} style={{ y: ys[i] }}>
            <Link href={`/gallery#${g.id}`} className="group block">
              <div className={cn("relative overflow-hidden rounded-[24px] bg-sand-300 shadow-lift", planes[i].ratio)}>
                <Image src={g.photo.src} alt={g.photo.alt} fill sizes={planes[i].sizes} className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <p className="mt-3 flex items-baseline justify-between gap-3 text-sm">
                <span className="font-semibold text-navy-900">{g.title}</span>
                <span className="text-ink-400">{g.category}</span>
              </p>
            </Link>
          </motion.li>
        ))}
      </ul>
      {PHOTOS_ARE_PLACEHOLDERS && <p className="container-hn mt-4 text-xs text-ink-400">Sample photos — to be replaced with Highway Nest&apos;s own.</p>}
    </section>
  );
}
