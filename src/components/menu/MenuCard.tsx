import Image from "next/image";
import { menuIcons } from "@/components/ui/icons";
import { DemoTag } from "@/components/ui/Badge";
import { MENU_IS_DEMO, type MenuItem } from "@/data/menu";
import { cn, formatPrice } from "@/lib/format";
import { AddToCart } from "./AddToCart";

/** Editorial menu row: a round plate, the name, a dotted leader to the price. */
export function MenuCard({ item, className }: { item: MenuItem; className?: string }) {
  const Icon = menuIcons[item.icon];

  return (
    <article className={cn("group flex items-center gap-4 py-5 sm:gap-6", className)}>
      <div className="relative size-20 shrink-0 overflow-hidden rounded-full bg-sand-300 shadow-object sm:size-24">
        {item.image ? (
          <Image src={item.image} alt={item.name} fill sizes="96px" className="object-cover transition-transform duration-700 group-hover:rotate-12" />
        ) : (
          <span className="absolute inset-0 grid place-items-center text-navy-700" aria-hidden="true">
            <Icon className="size-8" strokeWidth={1.5} />
          </span>
        )}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-3">
          <h3 className="poster text-[1.65rem] leading-none text-navy-900 sm:text-[1.85rem]">{item.name}</h3>
          <span aria-hidden="true" className="mb-1 hidden flex-1 border-b border-dotted border-navy-900/25 sm:block" />
          <p className="poster shrink-0 text-[1.5rem] leading-none tabular-nums text-navy-900 max-sm:ml-auto">{formatPrice(item.price)}</p>
        </div>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink-500">{item.description}</p>
        <div className="mt-3 flex items-center justify-between gap-3">
          <span className="flex items-center gap-2 text-xs font-medium text-ink-400">
            {item.tags?.[0]}
            {MENU_IS_DEMO && <DemoTag />}
          </span>
          <AddToCart id={item.id} name={item.name} disabled={!item.available} />
        </div>
      </div>
    </article>
  );
}
