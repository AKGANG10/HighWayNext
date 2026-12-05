"use client";

import { motion, useTransform } from "framer-motion";
import { ArrowRight, Navigation } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { business } from "@/data/business";
import { PHOTOS_ARE_PLACEHOLDERS, photos } from "@/data/media";
import { SceneIndex, SceneTrack } from "./SceneTrack";
import { useScene } from "./useScene";

type Props = {
  title?: string;
  secondary?: { href: string; label: string };
  index?: { n: string; label: string };
};

/**
 * 09 BACK TO THE ROAD
 * The camera pulls back out to the highway; the journey continues.
 */
export function SceneReturn({ title = "Back on the road.", secondary = { href: "/menu", label: "See the menu" }, index }: Props) {
  const [ref, p] = useScene<HTMLElement>();

  const scale = useTransform(p, [0, 0.75], [1.45, 1]);
  const veil = useTransform(p, [0, 0.6], [0.65, 0.45]);
  const titleY = useTransform(p, [0, 0.4], ["12svh", "0svh"]);
  const titleOpacity = useTransform(p, [0, 0.22], [0, 1]);
  const ctaOpacity = useTransform(p, [0.28, 0.42], [0, 1]);
  const ctaY = useTransform(p, [0.28, 0.42], [30, 0]);

  return (
    <SceneTrack trackRef={ref} length={2.2} label="Get directions" stageClassName="bg-night text-white">
      <motion.div className="rm-reset absolute inset-0" style={{ scale }}>
        <Image src={photos.lightTrails.src} alt={photos.lightTrails.alt} fill sizes="100vw" className="object-cover" />
      </motion.div>
      <motion.div aria-hidden="true" className="absolute inset-0 bg-night" style={{ opacity: veil }} />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-night to-transparent" />

      {index && (
        <div className="absolute left-5 top-24 sm:left-8 lg:left-12 lg:top-28">
          <SceneIndex n={index.n} label={index.label} className="text-white/75" />
        </div>
      )}

      <div className="container-hn relative flex h-full flex-col justify-end pb-[calc(env(safe-area-inset-bottom)+7rem)] md:pb-16">
        <motion.h2 className="rm-reset poster max-w-5xl text-[clamp(3.5rem,11vw,10rem)] text-paint" style={{ y: titleY, opacity: titleOpacity }}>
          {title}
        </motion.h2>
        <motion.div className="rm-reset mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between" style={{ opacity: ctaOpacity, y: ctaY }}>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={business.links.directions} variant="light" size="lg" className="h-14 px-7 text-base">
              <Navigation className="size-5" aria-hidden="true" /> Get directions
            </ButtonLink>
            <ButtonLink href={secondary.href} variant="ghost" size="lg" className="h-14 px-7 text-base">
              {secondary.label} <ArrowRight className="size-5" aria-hidden="true" />
            </ButtonLink>
          </div>
          <address className="not-italic text-sm leading-relaxed text-white/75 md:text-right">
            {business.address.full}
            <br />
            {business.highway.label} · near {business.highway.landmark}
            <br />
            <span className="text-white">
              {business.hours.label} · {business.services.join(" · ")}
            </span>
          </address>
        </motion.div>
      </div>
      {PHOTOS_ARE_PLACEHOLDERS && <p className="absolute bottom-3 right-4 hidden text-[0.65rem] font-medium text-white/40 md:block">Sample photo</p>}
    </SceneTrack>
  );
}
