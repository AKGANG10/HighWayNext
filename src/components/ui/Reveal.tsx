"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

type RevealProps = {
  children: ReactNode;
  /** Classes for the outer element (grid placement, borders, spacing). */
  className?: string;
  /** Classes for the inner, masked element (layout of the children). */
  innerClassName?: string;
  delay?: number;
  as?: "div" | "li" | "section" | "article";
};

// The outer element is what the viewport watches; the inner one carries the mask.
// (Chrome treats a fully clipped element as never intersecting.)
const rise = (delay: number): Variants => ({
  hidden: { clipPath: "inset(0% 0% 100% 0%)", y: 28 },
  shown: { clipPath: "inset(-10% -10% -10% -10%)", y: 0, transition: { duration: 0.9, ease, delay } },
});

/** Content rises out of a mask as it enters the viewport (once). */
export function Reveal({ children, className, innerClassName, delay = 0, as = "div" }: RevealProps) {
  const Tag = motion[as];
  return (
    <Tag className={className} initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.15 }}>
      <motion.div className={innerClassName} variants={rise(delay)}>
        {children}
      </motion.div>
    </Tag>
  );
}

const open = (delay: number): Variants => ({
  hidden: { clipPath: "inset(12% 10% 12% 10%)" },
  shown: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.2, ease, delay } },
});
const settle = (delay: number): Variants => ({
  hidden: { scale: 1.15 },
  shown: { scale: 1, transition: { duration: 1.5, ease, delay } },
});

/** Photo window opens from an inset while the image settles back — a camera, not a fade. */
export function PhotoReveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.2 }}>
      <motion.div className={className} variants={open(delay)}>
        <motion.div className="h-full w-full" variants={settle(delay)}>
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
