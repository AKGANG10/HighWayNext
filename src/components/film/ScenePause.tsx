"use client";

import { motion, useMotionTemplate, useTransform } from "framer-motion";
import Image from "next/image";
import { PHOTOS_ARE_PLACEHOLDERS, photos } from "@/data/media";
import { SceneIndex, SceneTrack } from "./SceneTrack";
import { useScene } from "./useScene";

/**
 * 06 THE PAUSE → 07 EVENING
 * A small window of outdoor seating in a lot of quiet space opens to full screen;
 * then evening light wipes down over the day.
 */
export function ScenePause() {
  const [ref, p] = useScene<HTMLElement>();

  // 1 → 0 as the window opens (responsive insets come from CSS variables)
  const shut = useTransform(p, [0.06, 0.46], [1, 0]);
  const radius = useTransform(p, [0.06, 0.46], [28, 0]);
  const windowClip = useMotionTemplate`inset(calc(var(--wt) * ${shut}) calc(var(--wr) * ${shut}) calc(var(--wb) * ${shut}) calc(var(--wl) * ${shut}) round ${radius}px)`;
  const dayScale = useTransform(p, [0.06, 0.5], [1.3, 1]);

  const dusk = useTransform(p, [0.54, 0.82], [100, 0]);
  const duskClip = useMotionTemplate`inset(0% 0% ${dusk}% 0%)`;
  const duskScale = useTransform(p, [0.54, 0.9], [1.14, 1]);
  const amber = useTransform(p, [0.6, 0.9], [0, 0.28]);
  const shade = useTransform(p, [0.3, 0.5], [0, 1]);

  const headColor = useTransform(p, [0.24, 0.4], ["#061b3d", "#ffffff"]);
  const subColor = useTransform(p, [0.24, 0.4], ["#2b3645", "rgba(255,255,255,0.85)"]);
  const headOpacity = useTransform(p, [0.5, 0.6], [1, 0]);
  const headY = useTransform(p, [0.5, 0.6], [0, -40]);

  const eveOpacity = useTransform(p, [0.66, 0.76], [0, 1]);
  const eveY = useTransform(p, [0.66, 0.76], [40, 0]);

  return (
    <SceneTrack trackRef={ref} length={3.6} label="Outdoor seating, from day to evening" stageClassName="bg-cream-50 text-navy-900">
      {/* The window */}
      <motion.div
        className="rm-reset absolute inset-0 overflow-hidden [--wb:16%] [--wl:6%] [--wr:6%] [--wt:42%] md:[--wb:14%] md:[--wl:36%] md:[--wr:7%] md:[--wt:20%]"
        style={{ clipPath: windowClip }}
      >
        <motion.div className="rm-reset absolute inset-0" style={{ scale: dayScale }}>
          <Image src={photos.seatingDay.src} alt={photos.seatingDay.alt} fill sizes="100vw" className="object-cover" />
        </motion.div>
        <motion.div className="rm-hide absolute inset-0" style={{ clipPath: duskClip }}>
          <motion.div className="absolute inset-0" style={{ scale: duskScale }}>
            <Image src={photos.seatingEvening.src} alt={photos.seatingEvening.alt} fill sizes="100vw" className="object-cover" />
          </motion.div>
        </motion.div>
        <motion.div aria-hidden="true" className="absolute inset-0 bg-[#c46a1c] mix-blend-multiply" style={{ opacity: amber }} />
        <motion.div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night/75 via-night/10 to-night/45" style={{ opacity: shade }} />
        {PHOTOS_ARE_PLACEHOLDERS && <p className="absolute bottom-3 right-4 text-[0.65rem] font-medium text-white/60">Sample photo</p>}
      </motion.div>

      {/* 06 — Take a breath */}
      <motion.div className="rm-reset container-hn absolute inset-x-0 top-0 pt-24 sm:pt-28 lg:pt-32" style={{ opacity: headOpacity, y: headY }}>
        <motion.div style={{ color: headColor }}>
          <SceneIndex n="06" label="The pause" />
          <h2 className="accent mt-4 text-[clamp(3.5rem,9vw,8.5rem)] leading-[0.92]">
            Take a<br />
            breath.
          </h2>
        </motion.div>
        <motion.p className="mt-5 max-w-xs text-lg leading-relaxed" style={{ color: subColor }}>
          Outdoor seating — sit a little longer before the next stretch.
        </motion.p>
      </motion.div>

      {/* 07 — Evening */}
      <motion.div
        className="rm-hide container-hn absolute inset-x-0 bottom-0 pb-[calc(env(safe-area-inset-bottom)+7rem)] text-white md:pb-14"
        style={{ opacity: eveOpacity, y: eveY }}
      >
        <SceneIndex n="07" label="Evening" className="text-white/75" />
        <h2 className="poster mt-4 max-w-4xl text-[clamp(3rem,8vw,7.5rem)] text-paint">When the sky turns amber.</h2>
        <p className="mt-4 max-w-md text-lg leading-relaxed text-white/85">
          The heat drops away, the lights come on, and the highway hum becomes background music. This is the hour to stay.
        </p>
      </motion.div>
    </SceneTrack>
  );
}
