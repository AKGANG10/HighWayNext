"use client";

import { motion, useTransform } from "framer-motion";
import Image from "next/image";
import { business } from "@/data/business";
import { PHOTOS_ARE_PLACEHOLDERS, photos } from "@/data/media";
import { HighwaySign } from "./HighwaySign";
import { SceneIndex, SceneTrack } from "./SceneTrack";
import { useScene } from "./useScene";

/**
 * 01 THE ROAD → 02 THE APPROACH
 * The camera drives forward: the road grows, the name splits and passes like
 * roadside lettering, the sign approaches and passes, then daylight opens into the stop.
 */
export function SceneRoad() {
  const [ref, p] = useScene<HTMLElement>();

  const photoScale = useTransform(p, [0, 1], [1.06, 1.7]);
  const veil = useTransform(p, [0, 0.45, 0.85], [0.3, 0.42, 0.55]);

  const leftX = useTransform(p, [0, 0.38], ["0vw", "-62vw"]);
  const rightX = useTransform(p, [0, 0.38], ["0vw", "62vw"]);
  const titleScale = useTransform(p, [0, 0.38], [1, 1.35]);
  const titleOpacity = useTransform(p, [0.22, 0.36], [1, 0]);
  const introOpacity = useTransform(p, [0, 0.1], [1, 0]);
  const introY = useTransform(p, [0, 0.1], [0, 30]);

  const signOpacity = useTransform(p, [0.18, 0.26, 0.8, 0.88], [0, 1, 1, 0]);
  const signScale = useTransform(p, [0.18, 0.6, 0.88], [0.22, 1, 2.4]);
  const signX = useTransform(p, [0.18, 0.6, 0.88], ["10vw", "0vw", "70vw"]);
  const signY = useTransform(p, [0.18, 0.6, 0.88], ["-4svh", "0svh", "-14svh"]);
  const signRotate = useTransform(p, [0.18, 0.6, 0.88], [-4, -1, 6]);

  const arriveOpacity = useTransform(p, [0.4, 0.5, 0.78, 0.86], [0, 1, 1, 0]);
  const arriveY = useTransform(p, [0.4, 0.5, 0.78, 0.86], [48, 0, 0, -32]);

  const index1 = useTransform(p, [0.3, 0.38], [1, 0]);
  const index2 = useTransform(p, [0.38, 0.46, 0.84, 0.9], [0, 1, 1, 0]);

  const iris = useTransform(p, [0.86, 1], ["circle(0% at 50% 58%)", "circle(150% at 50% 58%)"]);

  return (
    <SceneTrack trackRef={ref} length={3.2} label="The road to Highway Nest" stageClassName="bg-night text-white">
      {/* Background: the highway, driving forward */}
      <motion.div className="rm-reset absolute inset-0 origin-[50%_58%]" style={{ scale: photoScale }}>
        <Image src={photos.roadShade.src} alt={photos.roadShade.alt} fill priority sizes="100vw" className="object-cover" />
      </motion.div>
      <motion.div aria-hidden="true" className="absolute inset-0 bg-night" style={{ opacity: veil }} />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-night/70 to-transparent" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-night/85 to-transparent" />

      {/* Scene markers */}
      <div className="absolute left-5 top-24 sm:left-8 lg:left-12 lg:top-28">
        <motion.div style={{ opacity: index1 }}>
          <SceneIndex n="01" label="The road" className="text-white/75" />
        </motion.div>
        <motion.div className="rm-hide absolute left-0 top-0" style={{ opacity: index2 }}>
          <SceneIndex n="02" label="The approach" className="whitespace-nowrap text-white/75" />
        </motion.div>
      </div>

      {/* Title: passes like roadside lettering */}
      <motion.div className="rm-reset absolute inset-0 flex flex-col items-center justify-center pb-[6svh]" style={{ opacity: titleOpacity, scale: titleScale }}>
        <h1 className="sr-only">
          {business.name} — {business.tagline}
        </h1>
        <motion.span aria-hidden="true" className="rm-reset poster block text-[clamp(5rem,21vw,19rem)] text-paint" style={{ x: leftX }}>
          Highway
        </motion.span>
        <motion.span aria-hidden="true" className="rm-reset poster -mt-[0.06em] block text-[clamp(5rem,21vw,19rem)] text-paint" style={{ x: rightX }}>
          Nest
        </motion.span>
      </motion.div>

      {/* Opening caption */}
      <motion.div
        className="rm-reset container-hn absolute inset-x-0 bottom-0 flex flex-col gap-6 pb-[calc(env(safe-area-inset-bottom)+7rem)] sm:flex-row sm:items-end sm:justify-between md:pb-12"
        style={{ opacity: introOpacity, y: introY }}
      >
        <p className="accent max-w-md text-2xl leading-snug text-white sm:text-3xl">{business.tagline}</p>
        <div className="flex flex-col items-start gap-3 sm:items-end">
          <p className="text-sm font-medium text-white/80">
            {business.highway.label} · {business.hours.label}
          </p>
          <p className="scene-index flex items-center gap-3 text-white/60">
            Scroll to arrive <span aria-hidden="true" className="h-px w-10 bg-white/50" />
          </p>
        </div>
      </motion.div>

      {/* The sign approaches, then passes */}
      <div className="rm-hide pointer-events-none absolute inset-x-0 top-[24svh] flex justify-center text-[clamp(8px,2.3vw,17px)] md:left-auto md:right-[7vw] md:top-[26svh] md:block">
        <motion.div className="rm-reset origin-center" style={{ opacity: signOpacity, scale: signScale, x: signX, y: signY, rotate: signRotate }}>
          <HighwaySign />
        </motion.div>
      </div>

      {/* Arrival copy */}
      <motion.div
        className="rm-hide container-hn absolute inset-x-0 bottom-0 pb-[calc(env(safe-area-inset-bottom)+7rem)] md:bottom-auto md:top-[30svh] md:pb-0"
        style={{ opacity: arriveOpacity, y: arriveY }}
      >
        <div className="max-w-md md:max-w-[38%]">
          <p className="poster text-[clamp(2.75rem,6vw,5.5rem)] text-paint">Near {business.highway.landmark},</p>
          <p className="accent mt-3 text-2xl leading-snug text-white/90 sm:text-3xl">the road finally gives you a reason to slow down.</p>
          <p className="mt-5 text-sm text-white/70">
            {business.address.full} · {business.highway.code}
          </p>
        </div>
      </motion.div>

      {PHOTOS_ARE_PLACEHOLDERS && (
        <p className="absolute bottom-3 right-4 hidden text-[0.65rem] font-medium text-white/45 md:block">Sample photo</p>
      )}

      {/* Daylight opens into the stop */}
      <motion.div aria-hidden="true" className="rm-hide absolute inset-0 bg-cream-100" style={{ clipPath: iris }} />
    </SceneTrack>
  );
}
