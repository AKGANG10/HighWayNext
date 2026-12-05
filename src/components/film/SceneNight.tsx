"use client";

import { motion, useTransform } from "framer-motion";
import Image, { getImageProps } from "next/image";
import { business } from "@/data/business";
import { photos } from "@/data/media";
import { SceneIndex, SceneTrack } from "./SceneTrack";
import { useScene } from "./useScene";

const night = photos.cafeNight;
const { props: nightImg } = getImageProps({ src: night.src, alt: "", width: 960, height: 1440, quality: 75 });

/**
 * 08 NIGHT — 24/7
 * The warm-lit night scene withdraws into the letters “24/7”; the dark settles in.
 */
export function SceneNight({ length = 3, index = { n: "08", label: "Night" } }: { length?: number; index?: { n?: string; label: string } }) {
  const [ref, p] = useScene<HTMLElement>();

  const photoOpacity = useTransform(p, [0.08, 0.38], [1, 0]);
  const textScale = useTransform(p, [0.08, 0.6], [1, 0.78]);
  const textY = useTransform(p, [0.3, 0.6], ["0svh", "-9svh"]);
  const copyOpacity = useTransform(p, [0.46, 0.58], [0, 1]);
  const copyY = useTransform(p, [0.46, 0.58], [40, 0]);
  const glow = useTransform(p, [0.4, 1], [0, 1]);

  return (
    <SceneTrack trackRef={ref} length={length} label="Open 24 hours" stageClassName="bg-night text-white">
      <h2 className="sr-only">Still open — {business.hours.label}, every day.</h2>

      {/* lamp glow on the horizon */}
      <motion.div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(60%_60%_at_50%_100%,rgb(242_179_92/0.22),transparent)]" style={{ opacity: glow }} />

      {/* 24/7, filled with the night */}
      <motion.div aria-hidden="true" className="rm-reset absolute inset-0" style={{ scale: textScale, y: textY }}>
        <p
          className="text-photo poster flex h-full w-full items-center justify-center pb-[8svh] text-[clamp(10rem,46vw,42rem)] leading-none"
          style={{ backgroundImage: `url(${nightImg.src})` }}
        >
          24/7
        </p>
      </motion.div>

      {/* the full scene, withdrawing into the letters */}
      <motion.div className="rm-hide absolute inset-0" style={{ opacity: photoOpacity }}>
        <Image src={night.src} alt={night.alt} fill sizes="100vw" className="object-cover" />
        <div aria-hidden="true" className="absolute inset-0 bg-night/25" />
      </motion.div>

      <div className="absolute left-5 top-24 sm:left-8 lg:left-12 lg:top-28">
        <SceneIndex n={index.n} label={index.label} className="text-white/75" />
      </div>

      <motion.div
        className="rm-reset container-hn absolute inset-x-0 bottom-0 flex flex-col gap-4 pb-[calc(env(safe-area-inset-bottom)+7rem)] md:flex-row md:items-end md:justify-between md:pb-14"
        style={{ opacity: copyOpacity, y: copyY }}
      >
        <p className="poster text-[clamp(3rem,7vw,6.5rem)] text-paint">Still open.</p>
        <p className="max-w-md text-lg leading-relaxed text-white/80 md:text-right">
          <span className="accent text-2xl text-lamp">Every hour, every night.</span>
          <br />
          Long-haul drivers, late buses, night owls — {business.name} is {business.hours.label.toLowerCase()}.
        </p>
      </motion.div>
    </SceneTrack>
  );
}
