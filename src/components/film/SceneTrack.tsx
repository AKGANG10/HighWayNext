import type { ReactNode, RefObject } from "react";
import { cn } from "@/lib/format";

type Props = {
  trackRef: RefObject<HTMLElement | null>;
  /** Track height in screens; the stage stays pinned for (length − 1) screens of scrolling. */
  length: number;
  label: string;
  className?: string;
  stageClassName?: string;
  children: ReactNode;
};

/** A tall scroll track with a pinned, full-screen stage. */
export function SceneTrack({ trackRef, length, label, className, stageClassName, children }: Props) {
  return (
    <section ref={trackRef} aria-label={label} className={cn("film-track relative", className)} style={{ height: `${length * 100}svh` }}>
      <div className={cn("film-stage sticky top-0 h-[100svh] overflow-hidden", stageClassName)}>{children}</div>
    </section>
  );
}

export function SceneIndex({ n, label, className }: { n?: string; label: string; className?: string }) {
  return (
    <p className={cn("scene-index flex items-center gap-3", className)}>
      {n && <span className="tabular-nums">{n}</span>}
      <span aria-hidden="true" className="h-px w-8 bg-current opacity-50" />
      {label}
    </p>
  );
}
