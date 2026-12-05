"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { MENU_IS_DEMO } from "@/data/menu";
import { PHOTOS_ARE_PLACEHOLDERS } from "@/data/media";
import { Disc } from "./Disc";
import { SceneIndex, SceneTrack } from "./SceneTrack";
import { useScene } from "./useScene";

const m = (id: string) => `/photos/menu/${id}.jpg`;

const chapters = [
  {
    n: "04",
    label: "Coffee",
    title: "A proper cup, any hour.",
    body: "Filter coffee poured tall, cappuccino, latte — or cold coffee for the hot afternoons.",
  },
  {
    n: "04",
    label: "Tea",
    title: "Chai for the long stretch.",
    body: "Masala chai, ginger tea, lemon tea and green tea — brewed fresh, day or night.",
  },
  {
    n: "05",
    label: "Food",
    title: "Something for the road.",
    body: "Samosas, puffs, pakoda, sandwiches and Maggi — quick bites that travel well.",
  },
];

// Progress windows for the three beats (inputs stay ascending inside [0, 1]).
const beats = [
  { input: [0, 0.26, 0.31], output: [1, 1, 0] },
  { input: [0.33, 0.38, 0.6, 0.65], output: [0, 1, 1, 0] },
  { input: [0.67, 0.72, 1], output: [0, 1, 1] },
];

function Caption({ p, i }: { p: MotionValue<number>; i: number }) {
  const opacity = useTransform(p, beats[i].input, beats[i].output);
  const y = useTransform(opacity, [0, 1], [28, 0]);
  const c = chapters[i];
  return (
    <motion.div className={i === 0 ? "rm-reset" : "rm-hide absolute inset-x-0 bottom-0"} style={{ opacity, y }}>
      <SceneIndex n={c.n} label={c.label} className="text-sand-700" />
      <h2 className="poster mt-4 text-[clamp(2.6rem,5.6vw,5rem)] text-navy-900">{c.title}</h2>
      <p className="mt-3 max-w-sm leading-relaxed text-ink-700">{c.body}</p>
    </motion.div>
  );
}

/**
 * 04 COFFEE → TEA → 05 FOOD
 * One anchored object at a time; each hands the stage to the next.
 * Smaller plates float at different depths and speeds.
 */
export function SceneTable() {
  const [ref, p] = useScene<HTMLElement>();

  const bg = useTransform(p, [0, 0.45, 0.86, 1], ["#f5efe5", "#efe1cb", "#f2e6d3", "#fbf8f3"]);
  const word = useTransform(p, [0, 0.27, 0.37, 0.6, 0.7, 1], ["0%", "0%", "-33.333%", "-33.333%", "-66.666%", "-66.666%"]);

  // Coffee: centre stage, then steps aside
  const cX = useTransform(p, [0, 0.27, 0.4], ["0vw", "0vw", "-36vw"]);
  const cY = useTransform(p, [0, 0.27, 0.4], ["4svh", "0svh", "-22svh"]);
  const cS = useTransform(p, [0, 0.27, 0.4], [0.92, 1, 0.34]);
  const cR = useTransform(p, [0, 0.4], [-25, 80]);
  const cO = useTransform(p, [0.4, 0.5], [1, 0]);

  // Tea: enters from the right, then steps aside
  const tX = useTransform(p, [0.25, 0.38, 0.6, 0.72], ["48vw", "0vw", "0vw", "36vw"]);
  const tY = useTransform(p, [0.25, 0.38, 0.6, 0.72], ["18svh", "0svh", "0svh", "-24svh"]);
  const tS = useTransform(p, [0.25, 0.38, 0.6, 0.72], [0.4, 1, 1, 0.32]);
  const tR = useTransform(p, [0.25, 0.72], [40, -50]);
  const tO = useTransform(p, [0.22, 0.27, 0.74, 0.82], [0, 1, 1, 0]);

  // Food: rises from below
  const fY = useTransform(p, [0.58, 0.72], ["75svh", "0svh"]);
  const fS = useTransform(p, [0.58, 0.72, 1], [0.6, 1, 1.04]);
  const fR = useTransform(p, [0.58, 1], [-30, 10]);

  // Depth plates: far (slow, small), mid, near (fast, large)
  const farY = useTransform(p, [0, 1], ["10svh", "-18svh"]);
  const midY = useTransform(p, [0, 1], ["24svh", "-40svh"]);
  const nearY = useTransform(p, [0, 1], ["50svh", "-80svh"]);
  const spin = useTransform(p, [0, 1], [0, 140]);

  return (
    <SceneTrack trackRef={ref} length={4.2} label="Coffee, tea and food" stageClassName="text-navy-900">
      <motion.div className="absolute inset-0" style={{ backgroundColor: bg }} />

      {/* The word behind the object */}
      <div aria-hidden="true" className="absolute inset-x-0 top-[36%] h-[0.8em] -translate-y-1/2 overflow-hidden md:top-1/2 text-center text-[clamp(7rem,31vw,30rem)] leading-[0.8]">
        <motion.div className="rm-reset" style={{ y: word }}>
          {["Coffee", "Chai", "Snacks"].map((w) => (
            <span key={w} className="poster block h-[0.8em] text-sand-300">
              {w}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Depth plates */}
      <motion.div aria-hidden="true" className="rm-hide absolute left-[6%] top-[14%] w-[16vmin] opacity-80" style={{ y: farY, rotate: spin }}>
        <Disc src={m("cappuccino")} alt="" position="50% 12%" sizes="160px" />
      </motion.div>
      <motion.div aria-hidden="true" className="rm-hide absolute right-[8%] top-[10%] hidden w-[13vmin] opacity-70 md:block" style={{ y: farY }}>
        <Disc src={m("popcorn")} alt="" sizes="140px" />
      </motion.div>
      <motion.div aria-hidden="true" className="rm-hide absolute right-[5%] top-[52%] w-[20vmin]" style={{ y: midY, rotate: spin }}>
        <Disc src={m("green-tea")} alt="" sizes="220px" />
      </motion.div>

      {/* Anchored objects */}
      <div className="absolute inset-x-0 bottom-[34svh] top-[4svh] grid place-items-center md:bottom-[6svh] md:left-[30vw] md:top-[6svh]">
        <motion.div className="rm-reset absolute w-[min(62vmin,560px)]" style={{ x: cX, y: cY, scale: cS, rotate: cR, opacity: cO }}>
          <Disc src={m("cafe-latte")} alt="A cup of coffee with latte art, seen from above" position="45% 50%" priority />
        </motion.div>
        <motion.div className="rm-hide absolute w-[min(60vmin,540px)]" style={{ x: tX, y: tY, scale: tS, rotate: tR, opacity: tO }}>
          <Disc src={m("lemon-tea")} alt="A cup of lemon tea, seen from above" position="40% 40%" />
        </motion.div>
        <motion.div className="rm-hide absolute w-[min(64vmin,580px)]" style={{ y: fY, scale: fS, rotate: fR }}>
          <Disc src={m("veg-samosa")} alt="Samosas served in a basket" position="50% 45%" />
        </motion.div>
      </div>

      {/* Near plate passes in front of everything */}
      <motion.div aria-hidden="true" className="rm-hide pointer-events-none absolute left-[42%] top-[86%] hidden w-[22vmin] md:block" style={{ y: nearY }}>
        <Disc src={m("veg-puff")} alt="" sizes="260px" />
      </motion.div>

      {/* Foreground copy */}
      <div className="container-hn pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-6 pb-[calc(env(safe-area-inset-bottom)+6.5rem)] md:flex-row md:items-end md:justify-between md:pb-12">
        <div className="relative max-w-md">
          {chapters.map((_, i) => (
            <Caption key={i} p={p} i={i} />
          ))}
        </div>
        <div className="pointer-events-auto flex flex-col items-start gap-3 md:items-end">
          <div className="flex flex-wrap gap-2">
            <ButtonLink href="/menu" variant="primary" size="lg">
              See the menu <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/order" variant="outline" size="lg" className="max-sm:hidden">
              Start an order
            </ButtonLink>
          </div>
          {(MENU_IS_DEMO || PHOTOS_ARE_PLACEHOLDERS) && (
            <p className="text-xs text-ink-500">Demo menu · sample photos — to be confirmed by Highway Nest</p>
          )}
        </div>
      </div>
    </SceneTrack>
  );
}
