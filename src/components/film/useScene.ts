"use client";

import { useScroll, useSpring, type MotionValue } from "framer-motion";
import { useRef, type RefObject } from "react";

/**
 * Scroll progress (0 → 1) of a tall scene track while its sticky stage is pinned.
 * Lightly sprung so scrubbing feels like a camera, not a scrollbar.
 */
export function useScene<T extends HTMLElement = HTMLElement>(): [RefObject<T | null>, MotionValue<number>] {
  const ref = useRef<T>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 34, mass: 0.3, restDelta: 0.0005 });
  return [ref, progress];
}

/** Progress of an element as it travels through the viewport (bottom edge → top edge). */
export function usePassage<T extends HTMLElement = HTMLElement>(): [RefObject<T | null>, MotionValue<number>] {
  const ref = useRef<T>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 34, mass: 0.3, restDelta: 0.0005 });
  return [ref, progress];
}
