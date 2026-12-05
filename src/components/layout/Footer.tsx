import { ArrowUpRight, MessageCircle, Navigation, Phone } from "lucide-react";
import Link from "next/link";
import { business, hasPhone, hasWhatsApp, navLinks } from "@/data/business";
import { PHOTOS_ARE_PLACEHOLDERS } from "@/data/media";
import { MENU_IS_DEMO } from "@/data/menu";
import { OpenBadge } from "@/components/ui/Badge";
import { Logo } from "@/components/ui/Logo";

const chip =
  "inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-night text-white">
      <div className="container-hn grid gap-12 pb-[calc(7rem+env(safe-area-inset-bottom))] pt-16 md:grid-cols-12 md:pb-12">
        <div className="flex flex-col items-start gap-5 md:col-span-5">
          <Link href="/" aria-label="Highway Nest — home" className="rounded-2xl bg-white px-4 py-2.5">
            <Logo className="h-10 w-auto" />
          </Link>
          <p className="accent max-w-sm text-2xl leading-snug text-white/90">{business.tagline}</p>
          <OpenBadge tone="dark" />
        </div>

        <div className="md:col-span-3">
          <h2 className="eyebrow text-white/45">Explore</h2>
          <ul className="mt-4 flex flex-col gap-2.5 text-white/75">
            {[{ href: "/", label: "Home" }, ...navLinks, { href: "/order", label: "Order" }].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <h2 className="eyebrow text-white/45">Visit</h2>
          <address className="mt-4 not-italic leading-relaxed text-white/75">
            {business.address.lines.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
            <span className="mt-2 block text-white/55">
              {business.highway.label} · near {business.highway.landmark}
            </span>
          </address>
          <p className="mt-3 text-sm text-white/55">{business.services.join(" · ")}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <a href={business.links.directions} target="_blank" rel="noopener noreferrer" className={`${chip} bg-white text-navy-900 hover:bg-navy-50`}>
              <Navigation className="size-4" aria-hidden="true" /> Directions
            </a>
            {hasPhone && (
              <a href={`tel:+${business.contact.phone}`} className={`${chip} text-white ring-1 ring-inset ring-white/30 hover:bg-white/10`}>
                <Phone className="size-4" aria-hidden="true" /> Call
              </a>
            )}
            {hasWhatsApp && (
              <a
                href={`https://wa.me/${business.contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`${chip} text-white ring-1 ring-inset ring-white/30 hover:bg-white/10`}
              >
                <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
              </a>
            )}
          </div>
          {business.social.length > 0 && (
            <ul className="mt-5 flex gap-4 text-sm text-white/75">
              {business.social.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-white">
                    {s.label} <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:justify-between md:col-span-12">
          <p>
            © {business.copyrightYear} {business.legalName}. All rights reserved.
          </p>
          <p className="sm:max-w-[60%] sm:text-right">
            {MENU_IS_DEMO && "Menu items and prices are a demo preview. "}
            {PHOTOS_ARE_PLACEHOLDERS && "Photos are free stock images (Pexels) used as placeholders until Highway Nest's own photos are added."}
          </p>
        </div>
      </div>
    </footer>
  );
}
