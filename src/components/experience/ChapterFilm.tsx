"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import Image from "next/image";
import { SceneIndex, SceneTrack } from "@/components/film/SceneTrack";
import { useScene } from "@/components/film/useScene";
import { PHOTOS_ARE_PLACEHOLDERS, type Photo } from "@/data/media";
import { cn } from "@/lib/format";

export type ChapterData = { label: string; title: string; body: string; photo: Photo };

// Desktop geometry, in vw: an intro column, then one wide panel per chapter.
const INTRO = 36;
const PANEL = 64;
const TAIL = 8;

/**
 * The journey as a horizontal film on desktop: vertical scroll drives the camera sideways
 * past each chapter, with numbers, photos and words moving at different depths.
 * On small screens it falls back to a vertical sequence.
 */
export function ChapterFilm({ chapters, title }: { chapters: ChapterData[]; title: string }) {
  const [ref, p] = useScene<HTMLElement>();
  const travel = INTRO + chapters.length * PANEL + TAIL - 100;
  const x = useTransform(p, [0, 1], ["0vw", `-${travel}vw`]);

  return (
    <SceneTrack
      trackRef={ref}
      length={1 + travel / 100}
      label="The journey, chapter by chapter"
      className="bg-cream-100 max-lg:h-auto!"
      stageClassName="isolate max-lg:static! max-lg:h-auto! max-lg:overflow-visible! motion-reduce:overflow-x-auto!"
    >
      <motion.div className="flex flex-col max-lg:transform-none! motion-reduce:transform-none! lg:h-full lg:w-max lg:flex-row" style={{ x }}>
        <header className="container-hn pb-6 pt-20 sm:pt-24 lg:flex lg:h-full lg:w-[36vw] lg:max-w-none lg:shrink-0 lg:flex-col lg:justify-end lg:px-0 lg:pb-[14svh] lg:pl-[5vw] lg:pt-0">
          <SceneIndex label="The journey" className="text-sand-700" />
          <h2 className="poster mt-5 text-[clamp(3.5rem,6.6vw,7rem)] text-navy-900">{title}</h2>
          <p aria-hidden="true" className="mt-8 hidden items-center gap-3 text-sm font-medium text-ink-500 lg:flex">
            Keep scrolling <span className="h-px w-16 bg-current" /> →
          </p>
        </header>
        {chapters.map((c, i) => (
          <Panel key={c.label} c={c} i={i} p={p} travel={travel} />
        ))}
      </motion.div>

      {/* progress along the road */}
      <div aria-hidden="true" className="absolute inset-x-[5vw] bottom-8 hidden h-px bg-navy-900/15 lg:block motion-reduce:hidden!">
        <motion.div className="h-full origin-left bg-navy-800" style={{ scaleX: p }} />
      </div>
    </SceneTrack>
  );
}

function Panel({ c, i, p, travel }: { c: ChapterData; i: number; p: MotionValue<number>; travel: number }) {
  const n = String(i + 1).padStart(2, "0");
  const flip = i % 2 === 1;
  // Progress at which this panel sits in the middle of the screen.
  const centre = Math.min(1, Math.max(0, (INTRO + i * PANEL + PANEL / 2 - 50) / travel));
  // Positive factor = drifts against the camera (feels farther); negative = foreground.
  const shift = (k: number) => (v: number) => `${(v - centre) * travel * k}vw`;
  const numX = useTransform(p, shift(0.24));
  const imgX = useTransform(p, shift(0.1));
  const textX = useTransform(p, shift(-0.06));

  return (
    <article className="container-hn relative py-10 lg:h-full lg:w-[64vw] lg:max-w-none lg:shrink-0 lg:p-0">
      <motion.p
        aria-hidden="true"
        className={cn(
          "rm-reset poster pointer-events-none absolute -z-10 hidden select-none text-[46svh] leading-none text-sand-300 lg:block",
          flip ? "bottom-[3svh] right-[1vw]" : "left-0 top-[6svh]",
        )}
        style={{ x: numX }}
      >
        {n}
      </motion.p>

      <div
        className={cn(
          "relative aspect-[4/5] overflow-hidden rounded-[28px] bg-sand-300 sm:aspect-[16/11] lg:absolute lg:aspect-auto",
          flip ? "lg:bottom-[10svh] lg:left-[4vw] lg:h-[46svh] lg:w-[34vw]" : "lg:right-[4vw] lg:top-[14svh] lg:h-[60svh] lg:w-[31vw]",
        )}
      >
        <motion.div className="rm-reset absolute inset-y-0 -left-[12vw] -right-[12vw] max-lg:inset-x-0! max-lg:transform-none!" style={{ x: imgX }}>
          <Image src={c.photo.src} alt={c.photo.alt} fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
        </motion.div>
        {PHOTOS_ARE_PLACEHOLDERS && <p className="absolute bottom-3 right-4 text-[0.65rem] font-medium text-white/70">Sample photo</p>}
      </div>

      <motion.div
        className={cn(
          "rm-reset relative mt-6 max-lg:transform-none! lg:absolute lg:mt-0",
          flip ? "lg:right-[3vw] lg:top-[13svh] lg:w-[22vw]" : "lg:bottom-[11svh] lg:left-[4vw] lg:w-[23vw]",
        )}
        style={{ x: textX }}
      >
        <SceneIndex n={n} label={c.label} className="text-sand-700" />
        <h3 className="poster mt-4 text-[clamp(2.6rem,4.2vw,4.5rem)] text-navy-900">{c.title}</h3>
        <p className="mt-3 max-w-sm leading-relaxed text-ink-700">{c.body}</p>
      </motion.div>
    </article>
  );
}
