"use client";

import { motion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, type KeyboardEvent } from "react";
import type { GalleryItem } from "@/data/gallery";
import { PHOTOS_ARE_PLACEHOLDERS } from "@/data/media";

type Props = { items: GalleryItem[]; index: number; onClose: () => void; onIndex: (i: number) => void };

const navBtn = "grid size-11 place-items-center rounded-full bg-white/10 text-white ring-1 ring-inset ring-white/20 transition-colors hover:bg-white/20";

export function Lightbox({ items, index, onClose, onIndex }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const item = items[index];

  const go = (delta: number) => onIndex((index + delta + items.length) % items.length);

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus?.();
    };
  }, []);

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === "Escape") return onClose();
    if (e.key === "ArrowRight") return go(1);
    if (e.key === "ArrowLeft") return go(-1);
    if (e.key === "Tab" && dialogRef.current) {
      const f = dialogRef.current.querySelectorAll<HTMLElement>("button, a[href]");
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }

  function onDragEnd(_: unknown, info: PanInfo) {
    if (info.offset.x < -70 || info.velocity.x < -400) go(1);
    else if (info.offset.x > 70 || info.velocity.x > 400) go(-1);
  }

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} — image ${index + 1} of ${items.length}`}
      onKeyDown={onKeyDown}
      className="fixed inset-0 z-[70] flex flex-col bg-navy-950/95 text-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div className="container-hn flex items-center justify-between pt-4 sm:pt-6">
        <p className="text-sm font-medium tabular-nums text-white/70">
          {index + 1} / {items.length}
        </p>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close gallery" className={navBtn}>
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 py-4 sm:px-20">
        <motion.div
          key={item.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25 }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          onDragEnd={onDragEnd}
          className="relative h-full w-full max-w-[1200px] cursor-grab touch-pan-y active:cursor-grabbing"
        >
          <Image src={item.photo.src} alt={item.photo.alt} fill sizes="100vw" className="pointer-events-none select-none object-contain" />
        </motion.div>

        <button type="button" onClick={() => go(-1)} aria-label="Previous image" className={`${navBtn} absolute left-4 top-1/2 hidden -translate-y-1/2 sm:grid`}>
          <ChevronLeft className="size-6" aria-hidden="true" />
        </button>
        <button type="button" onClick={() => go(1)} aria-label="Next image" className={`${navBtn} absolute right-4 top-1/2 hidden -translate-y-1/2 sm:grid`}>
          <ChevronRight className="size-6" aria-hidden="true" />
        </button>
      </div>

      <div className="container-hn flex items-end justify-between gap-6 pb-[calc(env(safe-area-inset-bottom)+1.5rem)] pt-2">
        <div aria-live="polite">
          <p className="text-xs font-medium text-white/60">
            {item.category}
            {PHOTOS_ARE_PLACEHOLDERS && <span className="ml-2 rounded bg-white/10 px-1.5 py-0.5">Sample photo</span>}
          </p>
          <p className="mt-1 font-display text-xl font-semibold">{item.title}</p>
          <p className="text-white/70">{item.caption}</p>
        </div>
        <div className="flex gap-2 sm:hidden">
          <button type="button" onClick={() => go(-1)} aria-label="Previous image" className={navBtn}>
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next image" className={navBtn}>
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
