"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, Navigation, ShoppingBag, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useState } from "react";
import { business, navLinks } from "@/data/business";
import { useCart } from "@/lib/cart-store";
import { cn } from "@/lib/format";
import { OpenBadge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { count } = useCart();

  // Activity keeps layouts mounted; make sure a transient menu never stays open.
  useLayoutEffect(() => () => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <nav aria-label="Primary" className="container-hn flex items-center justify-between gap-3 pt-3 sm:pt-4">
        <Link href="/" aria-label="Highway Nest — home" className="pointer-events-auto shrink-0 rounded-full bg-white px-4 py-2 shadow-[0_6px_24px_-10px_rgb(0_0_0/0.35)]">
          <Logo priority className="h-8 w-auto sm:h-9" />
        </Link>

        <ul className="pointer-events-auto hidden items-center gap-0.5 rounded-full bg-white/95 p-1 shadow-[0_6px_24px_-10px_rgb(0_0_0/0.35)] lg:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={cn(
                  "block rounded-full px-4 py-2 text-[0.92rem] font-medium transition-colors",
                  isActive(l.href) ? "bg-navy-800 text-white" : "text-ink-700 hover:bg-navy-50 hover:text-navy-900",
                )}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="pointer-events-auto flex items-center gap-2">
          <ButtonLink href="/order" variant="primary" size="md" className="h-12 shadow-[0_6px_24px_-10px_rgb(0_0_0/0.45)] max-sm:hidden" ariaLabel={`Order${count ? `, ${count} items in cart` : ""}`}>
            <ShoppingBag className="size-4" aria-hidden="true" />
            Order
            {count > 0 && <span className="grid min-w-5 place-items-center rounded-full bg-white px-1.5 text-[0.7rem] leading-5 text-navy-900">{count}</span>}
          </ButtonLink>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open navigation"
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="grid size-12 place-items-center rounded-full bg-white text-navy-900 shadow-[0_6px_24px_-10px_rgb(0_0_0/0.35)] transition-colors hover:bg-navy-50 lg:hidden"
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="pointer-events-auto fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-cream-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="container-hn flex h-16 shrink-0 items-center justify-between border-b border-ink-900/[0.07]">
              <Link href="/" onClick={() => setOpen(false)} aria-label="Highway Nest — home">
                <Logo className="h-8 w-auto" />
              </Link>
              <button
                type="button"
                autoFocus
                onClick={() => setOpen(false)}
                aria-label="Close navigation"
                className="grid size-11 place-items-center rounded-full text-navy-900 ring-1 ring-inset ring-ink-900/15 hover:bg-navy-50"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            <ul className="container-hn mt-6 flex flex-col">
              {[{ href: "/", label: "Home" }, ...navLinks, { href: "/order", label: "Order" }].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    aria-current={pathname === l.href ? "page" : undefined}
                    className="poster flex items-center justify-between border-b border-ink-900/[0.07] py-3 text-5xl text-navy-900 transition-colors hover:text-navy-600 aria-[current=page]:text-navy-600"
                  >
                    {l.label}
                    {l.href === "/order" && count > 0 && <span className="rounded-full bg-navy-800 px-2.5 py-0.5 font-sans text-sm text-white">{count}</span>}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="container-hn mt-auto flex flex-col gap-4 pb-10 pt-10">
              <OpenBadge className="self-start" />
              <p className="text-sm leading-relaxed text-ink-500">
                {business.address.full}
                <br />
                {business.highway.label} · near {business.highway.landmark}
              </p>
              <ButtonLink href={business.links.directions} variant="primary" size="lg" className="w-full">
                <Navigation className="size-4" aria-hidden="true" />
                Get directions
              </ButtonLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
