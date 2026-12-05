"use client";

import { BookOpen, Navigation, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { business } from "@/data/business";
import { useCart } from "@/lib/cart-store";
import { cn } from "@/lib/format";

/** Thumb-reach traveller actions on phones: Menu · Order · Directions. */
export function MobileQuickBar() {
  const pathname = usePathname();
  const { count } = useCart();
  const item = "flex flex-col items-center justify-center gap-1 rounded-xl py-2 text-[0.7rem] font-semibold transition-colors";

  return (
    <nav aria-label="Quick actions" className="fixed inset-x-3 z-40 md:hidden" style={{ bottom: "calc(env(safe-area-inset-bottom) + 0.75rem)" }}>
      <div className="grid grid-cols-3 gap-1 rounded-2xl bg-white/95 p-1.5 shadow-lift ring-1 ring-ink-900/10 backdrop-blur-md">
        <Link href="/menu" aria-current={pathname === "/menu" ? "page" : undefined} className={cn(item, pathname === "/menu" ? "bg-navy-50 text-navy-800" : "text-ink-700")}>
          <BookOpen className="size-5" aria-hidden="true" />
          Menu
        </Link>
        <Link href="/order" aria-current={pathname === "/order" ? "page" : undefined} className={cn(item, pathname === "/order" ? "bg-navy-50 text-navy-800" : "text-ink-700")}>
          <span className="relative">
            <ShoppingBag className="size-5" aria-hidden="true" />
            {count > 0 && (
              <span className="absolute -right-2.5 -top-1.5 grid min-w-4 place-items-center rounded-full bg-navy-800 px-1 text-[0.6rem] leading-4 text-white">{count}</span>
            )}
          </span>
          Order{count > 0 && <span className="sr-only">, {count} items</span>}
        </Link>
        <a href={business.links.directions} target="_blank" rel="noopener noreferrer" className={cn(item, "bg-navy-800 text-white")}>
          <Navigation className="size-5" aria-hidden="true" />
          Directions
        </a>
      </div>
    </nav>
  );
}
