"use client";

import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { MessageCircle, Navigation, Phone } from "lucide-react";
import { useRef, type PointerEvent } from "react";
import { HighwaySign } from "@/components/film/HighwaySign";
import { SceneIndex } from "@/components/film/SceneTrack";
import { OpenBadge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { business, hasPhone, hasWhatsApp } from "@/data/business";
import { CopyButton } from "./CopyButton";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Visit opener: the address set as a poster, and the roadside sign standing in 3D.
 * The sign turns as you scroll past it and leans toward the pointer.
 */
export function VisitHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 160, damping: 34, mass: 0.3, restDelta: 0.0005 });

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 120, damping: 18 });
  const sy = useSpring(py, { stiffness: 120, damping: 18 });

  const rotateY = useTransform([p, sx], ([s, x]: number[]) => -20 + s * 46 + x * 16);
  const rotateX = useTransform([p, sy], ([s, y]: number[]) => 4 - s * 8 - y * 10);
  const signX = useTransform(p, [0, 1], ["0vw", "16vw"]);
  const signScale = useTransform(p, [0, 1], [1, 1.2]);
  const wordY = useTransform(p, [0, 1], ["0%", "30%"]);
  const textY = useTransform(p, [0, 1], [0, -80]);

  function onMove(e: PointerEvent<HTMLElement>) {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  }

  return (
    <section
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={() => {
        px.set(0);
        py.set(0);
      }}
      className="relative isolate overflow-hidden bg-cream-100 lg:min-h-[100svh]"
    >
      {/* the road code, far behind */}
      <motion.p
        aria-hidden="true"
        className="rm-reset poster pointer-events-none absolute -bottom-[0.12em] right-[-0.04em] -z-10 select-none text-[clamp(10rem,38vw,36rem)] leading-none text-sand-300/45"
        style={{ y: wordY }}
      >
        {business.highway.code}
      </motion.p>

      <div className="container-hn grid items-center gap-y-16 pb-0 pt-28 sm:pt-32 lg:min-h-[100svh] lg:grid-cols-12 lg:pb-16">
        <motion.div className="rm-reset lg:col-span-7" style={{ y: textY }}>
          <SceneIndex label="Visit" className="text-sand-700" />
          <h1 className="poster mt-5 text-[clamp(3.75rem,9.4vw,9.25rem)] text-navy-900">
            <span className="sr-only">Visit {business.name}: </span>
            <span className="block">{business.address.lines[0]}</span>
            <span className="block text-sand-700">{business.address.lines[1]}</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-700">
            {business.address.lines[2]} · On the {business.highway.label}, near {business.highway.landmark}.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-semibold text-navy-900">
            <OpenBadge />
            {business.services.map((s) => (
              <span key={s} className="flex items-center gap-2">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-sand-700" />
                {s}
              </span>
            ))}
          </div>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href={business.links.directions} variant="primary" size="lg" className="h-14 px-7 text-base">
              <Navigation className="size-5" aria-hidden="true" /> Get directions
            </ButtonLink>
            {hasPhone && (
              <ButtonLink href={`tel:+${business.contact.phone}`} variant="outline" size="lg" className="h-14 px-7 text-base">
                <Phone className="size-5" aria-hidden="true" /> Call
              </ButtonLink>
            )}
            {hasWhatsApp && (
              <ButtonLink href={`https://wa.me/${business.contact.whatsapp}`} variant="whatsapp" size="lg" className="h-14 px-7 text-base">
                <MessageCircle className="size-5" aria-hidden="true" /> WhatsApp
              </ButtonLink>
            )}
            <CopyButton value={`${business.name}, ${business.address.full}`} label="Copy address" className="h-14 justify-center px-6" />
          </div>
        </motion.div>

        {/* the sign, standing on its posts */}
        <div className="relative flex h-[min(92vw,460px)] items-start justify-center [perspective:1100px] lg:col-span-5 lg:h-[70svh] lg:items-center">
          <motion.div
            className="rm-reset relative text-[clamp(10px,3vw,15px)] lg:text-[clamp(13px,1.2vw,19px)]"
            initial={{ opacity: 0, y: 60, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.2, ease, delay: 0.15 }}
          >
            <motion.div className="rm-reset relative [transform-style:preserve-3d]" style={{ rotateY, rotateX, x: signX, scale: signScale }}>
              <span aria-hidden="true" className="absolute left-[22%] top-[92%] h-[100vh] w-[0.75em] bg-gradient-to-r from-[#6b7079] via-[#c3c7cd] to-[#6b7079]" />
              <span aria-hidden="true" className="absolute right-[22%] top-[92%] h-[100vh] w-[0.75em] bg-gradient-to-r from-[#6b7079] via-[#c3c7cd] to-[#6b7079]" />
              <HighwaySign className="relative" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
