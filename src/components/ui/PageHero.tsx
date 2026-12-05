"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef, type ReactNode } from "react";
import { SceneIndex } from "@/components/film/SceneTrack";
import { PHOTOS_ARE_PLACEHOLDERS, type Photo } from "@/data/media";
import { cn } from "@/lib/format";

type Props = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  /** Full-bleed night opener with a photo that the camera pushes into. */
  photo?: Photo;
  /** Paper opener: objects on the right that drift at their own depth. */
  aside?: ReactNode;
  children?: ReactNode;
  className?: string;
};

/** Page opener in the film's language: oversized poster type, scroll-driven depth. */
export function PageHero({ eyebrow, title, description, photo, aside, children, className }: Props) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 160, damping: 34, mass: 0.3, restDelta: 0.0005 });

  const photoScale = useTransform(p, [0, 1], [1.04, 1.32]);
  const photoY = useTransform(p, [0, 1], ["0%", "12%"]);
  const titleY = useTransform(p, [0, 1], [0, -90]);
  const asideY = useTransform(p, [0, 1], [0, -220]);
  const asideRotate = useTransform(p, [0, 1], [0, -8]);

  if (photo) {
    return (
      <section ref={ref} className={cn("relative isolate flex min-h-[100svh] overflow-hidden bg-night text-white", className)}>
        <motion.div className="rm-reset absolute inset-0 -z-10" style={{ scale: photoScale, y: photoY }}>
          <Image src={photo.src} alt={photo.alt} fill priority sizes="100vw" className="object-cover" />
        </motion.div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/40 to-night/50" />
        <motion.div className="rm-reset container-hn flex w-full flex-col justify-end pb-[calc(env(safe-area-inset-bottom)+7rem)] pt-32 md:pb-16" style={{ y: titleY }}>
          <SceneIndex label={eyebrow} className="text-white/75" />
          <h1 className="poster mt-5 max-w-[15ch] text-[clamp(3.75rem,10.5vw,10rem)] text-paint">{title}</h1>
          {description && <div className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">{description}</div>}
          {children && <div className="mt-8">{children}</div>}
        </motion.div>
        {PHOTOS_ARE_PLACEHOLDERS && <p className="absolute bottom-3 right-4 hidden text-[0.65rem] font-medium text-white/45 md:block">Sample photo</p>}
      </section>
    );
  }

  return (
    <section ref={ref} className={cn("relative overflow-hidden bg-cream-100 text-navy-900", className)}>
      <div className={cn("container-hn grid items-end gap-12 pb-16 pt-32 sm:pb-20 sm:pt-36", aside ? "lg:grid-cols-12" : undefined)}>
        <motion.div className={cn("rm-reset", aside ? "lg:col-span-7" : "max-w-5xl")} style={{ y: titleY }}>
          <SceneIndex label={eyebrow} className="text-navy-600" />
          <h1 className="poster mt-5 text-[clamp(3.75rem,10vw,9.5rem)] text-navy-900">{title}</h1>
          {description && <div className="mt-6 max-w-xl text-lg leading-relaxed text-ink-700">{description}</div>}
          {children && <div className="mt-8">{children}</div>}
        </motion.div>
        {aside && (
          <motion.div className="rm-reset relative max-lg:hidden lg:col-span-5" style={{ y: asideY, rotate: asideRotate }}>
            {aside}
          </motion.div>
        )}
      </div>
    </section>
  );
}
