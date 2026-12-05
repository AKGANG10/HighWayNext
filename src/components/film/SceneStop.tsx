"use client";

import { motion, useTransform } from "framer-motion";
import { business } from "@/data/business";
import { SceneIndex, SceneTrack } from "./SceneTrack";
import { useScene } from "./useScene";

const words = [
  { text: "Stop.", top: "46%", tone: "text-paint" },
  { text: "Refresh.", top: "28%", tone: "text-[#f1c84b]" },
  { text: "Continue.", top: "10%", tone: "text-paint" },
];

/**
 * 03 THE STOP
 * Road-paint lettering on a perspective road: each word rises from the horizon
 * and passes under the camera as you scroll.
 */
export function SceneStop() {
  const [ref, p] = useScene<HTMLElement>();
  const strip = useTransform(p, [0, 1], ["-50%", "30%"]);
  const copyY = useTransform(p, [0, 1], [0, -40]);

  return (
    <SceneTrack trackRef={ref} length={3} label="Stop, refresh, continue" stageClassName="bg-cream-100 text-navy-900">
      <h2 className="sr-only">Stop. Refresh. Continue.</h2>

      {/* Horizon copy */}
      <motion.div className="rm-reset container-hn relative z-10 grid gap-6 pt-24 sm:pt-28 lg:grid-cols-12 lg:pt-32" style={{ y: copyY }}>
        <div className="lg:col-span-6">
          <SceneIndex n="03" label="The stop" className="text-navy-600" />
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-700 sm:text-xl">
            {business.name} is a roadside stop on the {business.highway.name}. Coffee, tea and snacks — a table inside, a seat outside, or the
            drive-through when you can&apos;t stop for long.
          </p>
        </div>
        <ul className="hidden content-start gap-x-8 gap-y-2 text-sm font-semibold text-navy-800 sm:grid sm:grid-cols-2 lg:col-span-4 lg:col-start-9 lg:pt-10">
          {[business.hours.label, ...business.services, "Outdoor seating"].map((f) => (
            <li key={f} className="flex items-center gap-2 border-b border-navy-900/10 pb-2">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-navy-600" />
              {f}
            </li>
          ))}
        </ul>
      </motion.div>

      {/* The road */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[62%] overflow-hidden [perspective-origin:50%_0%] [perspective:600px]">
        <div className="absolute bottom-0 left-1/2 h-[300%] w-[max(130vw,1100px)] origin-bottom [transform:translateX(-50%)_rotateX(74deg)] lg:w-[min(120vw,1500px)]">
          <div className="absolute inset-0 overflow-hidden bg-asphalt">
            {/* edge lines */}
            <span className="absolute inset-y-0 left-[7%] w-[1.1%] bg-paint/90" />
            <span className="absolute inset-y-0 right-[7%] w-[1.1%] bg-paint/90" />
            <motion.div className="rm-reset absolute inset-x-0 top-0 h-[200%]" style={{ y: strip }}>
              {/* lane dashes travel with the paint */}
              <span className="absolute inset-y-0 left-[24%] w-[0.9%] [background:repeating-linear-gradient(to_bottom,var(--color-paint)_0_2.2%,transparent_2.2%_5%)] opacity-80" />
              <span className="absolute inset-y-0 right-[24%] w-[0.9%] [background:repeating-linear-gradient(to_bottom,var(--color-paint)_0_2.2%,transparent_2.2%_5%)] opacity-80" />
              {words.map((w) => (
                <span
                  key={w.text}
                  className={`poster absolute left-1/2 block origin-top -translate-x-1/2 scale-y-[2.6] whitespace-nowrap text-[clamp(5.5rem,15vw,13rem)] ${w.tone}`}
                  style={{ top: w.top }}
                >
                  {w.text}
                </span>
              ))}
            </motion.div>
          </div>
        </div>
        {/* atmospheric haze at the horizon */}
        <div className="absolute inset-x-0 top-0 h-[38%] bg-gradient-to-b from-cream-100 via-cream-100/70 to-transparent" />
      </div>
    </SceneTrack>
  );
}
