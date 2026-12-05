"use client";

import { AnimatePresence, motion, useTransform } from "framer-motion";
import Image from "next/image";
import { useLayoutEffect, useMemo, useState } from "react";
import { usePassage } from "@/components/film/useScene";
import type { GalleryItem } from "@/data/gallery";
import { cn } from "@/lib/format";
import { Lightbox } from "./Lightbox";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Three columns that travel at different speeds on large screens, so the wall of photos
 * separates into depth as you scroll. Small screens get a simple grid in the same order.
 */
export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const categories = useMemo(() => ["All", ...Array.from(new Set(items.map((i) => i.category)))], [items]);
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState<number | null>(null);
  const [ref, p] = usePassage<HTMLDivElement>();
  const ys = [useTransform(p, [0, 1], [40, -40]), useTransform(p, [0, 1], [180, -180]), useTransform(p, [0, 1], [90, -90])];

  // Activity keeps hidden routes mounted — never come back to an open lightbox.
  useLayoutEffect(() => () => setActive(null), []);

  const shown = filter === "All" ? items : items.filter((i) => i.category === filter);
  const columns = [0, 1, 2].map((c) => shown.map((g, i) => ({ g, i })).filter(({ i }) => i % 3 === c));

  return (
    <>
      <div className="no-scrollbar -mx-5 flex gap-6 overflow-x-auto px-5 sm:mx-0 sm:px-0" role="group" aria-label="Filter gallery">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={filter === c}
            onClick={() => setFilter(c)}
            className={cn(
              "poster shrink-0 border-b-[3px] px-1 pb-1.5 pt-1 text-[1.6rem] leading-none transition-colors",
              filter === c ? "border-navy-800 text-navy-900" : "border-transparent text-ink-400 hover:text-navy-800",
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <div ref={ref} className="mt-12 grid items-start gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
        {columns.map((col, c) => (
          <motion.ul key={c} className="contents rm-reset lg:flex lg:flex-col lg:gap-14" style={{ y: ys[c] }}>
            {col.map(({ g, i }) => (
              <li key={g.id} id={g.id} className="scroll-mt-28" style={{ order: i }}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  className="group block w-full rounded-[22px] text-left focus-visible:outline-offset-4"
                  aria-label={`Open ${g.title} in fullscreen`}
                >
                  <motion.span
                    className="block overflow-hidden rounded-[22px] bg-sand-300"
                    initial={{ clipPath: "inset(10% 8% 10% 8% round 22px)" }}
                    whileInView={{ clipPath: "inset(0% 0% 0% 0% round 22px)" }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 1.1, ease }}
                  >
                    <Image
                      src={g.photo.src}
                      alt={g.photo.alt}
                      width={g.photo.width}
                      height={g.photo.height}
                      sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                      className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-105 max-lg:aspect-[4/5]"
                    />
                  </motion.span>
                  <span className="mt-4 flex items-baseline justify-between gap-3 px-1">
                    <span className="poster text-[1.7rem] leading-none text-navy-900">{g.title}</span>
                    <span className="shrink-0 text-xs font-medium text-ink-400">{g.category}</span>
                  </span>
                  <span className="mt-1 block px-1 text-sm text-ink-500">{g.caption}</span>
                </button>
              </li>
            ))}
          </motion.ul>
        ))}
      </div>

      <AnimatePresence>{active !== null && shown[active] && <Lightbox items={shown} index={active} onClose={() => setActive(null)} onIndex={setActive} />}</AnimatePresence>
    </>
  );
}
