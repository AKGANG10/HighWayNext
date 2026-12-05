"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/lib/cart-store";
import { formatPrice } from "@/lib/format";

/** Floating order summary shown while browsing once something is in the cart. */
export function CartBar() {
  const { count, total } = useCart();
  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-x-3 bottom-[calc(env(safe-area-inset-bottom)+5.75rem)] z-40 md:inset-x-auto md:bottom-6 md:right-6"
        >
          <Link
            href="/order"
            className="flex items-center gap-4 rounded-full bg-night p-2 pr-6 text-white shadow-lift transition-colors hover:bg-navy-900 md:min-w-[340px]"
          >
            <span className="relative grid size-11 place-items-center rounded-full bg-lamp text-night">
              <ShoppingBag className="size-5" aria-hidden="true" />
              <span className="absolute -right-1.5 -top-1.5 grid min-w-5 place-items-center rounded-full bg-white px-1 text-[0.65rem] font-bold leading-5 text-night ring-2 ring-night">
                {count}
              </span>
            </span>
            <span className="flex-1 leading-tight">
              <span className="block text-xs text-white/70">Your order</span>
              <span className="poster text-xl leading-none tabular-nums">
                {count} {count === 1 ? "item" : "items"} · {formatPrice(total)}
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold">
              Review
              <ArrowRight className="size-4" aria-hidden="true" />
            </span>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
