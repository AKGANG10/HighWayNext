"use client";

import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { menu, menuCategories, type MenuCategoryId } from "@/data/menu";
import { cn } from "@/lib/format";
import { CartBar } from "./CartBar";
import { MenuCard } from "./MenuCard";

type Filter = "all" | MenuCategoryId;

export function MenuBrowser() {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: menu.length };
    menu.forEach((m) => (c[m.category] = (c[m.category] ?? 0) + 1));
    return c;
  }, []);

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return menu.filter(
      (m) => (filter === "all" || m.category === filter) && (!q || m.name.toLowerCase().includes(q) || m.description.toLowerCase().includes(q)),
    );
  }, [filter, query]);

  return (
    <section aria-label="Menu" className="relative bg-cream-50 pb-32">
      <div className="sticky top-0 z-30 border-b border-navy-900/10 bg-cream-50/95 pt-[76px] backdrop-blur-md sm:pt-[84px]">
        <div className="container-hn flex flex-col gap-3 py-3 md:flex-row md:items-center md:justify-between">
          <div className="no-scrollbar -mx-5 flex gap-5 overflow-x-auto px-5 md:mx-0 md:px-0" role="group" aria-label="Filter by category">
            {menuCategories.map((c) => {
              const active = filter === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(c.id)}
                  className={cn(
                    "poster shrink-0 border-b-[3px] px-1 pb-1.5 pt-1 text-[1.6rem] leading-none transition-colors",
                    active ? "border-navy-800 text-navy-900" : "border-transparent text-ink-400 hover:text-navy-800",
                  )}
                >
                  {c.label}
                  <sup className={cn("ml-1 font-sans text-[0.6rem] font-semibold tabular-nums", active ? "text-navy-600" : "text-ink-300")}>{counts[c.id] ?? 0}</sup>
                </button>
              );
            })}
          </div>
          <label className="relative block md:w-72">
            <span className="sr-only">Search the menu</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-ink-400" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search coffee, chai, snacks…"
              className="h-11 w-full rounded-full bg-white pl-11 pr-10 text-sm text-ink-900 ring-1 ring-inset ring-ink-900/12 placeholder:text-ink-400 focus:outline-none focus:ring-2 focus:ring-navy-600 [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-full text-ink-500 hover:bg-ink-900/5"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            )}
          </label>
        </div>
      </div>

      <div className="container-hn pt-6">
        <p className="sr-only" aria-live="polite">
          {items.length} {items.length === 1 ? "item" : "items"} shown
        </p>
        <ul className="grid gap-x-16 divide-y divide-navy-900/10 lg:grid-cols-2 lg:divide-y-0">
          {items.map((item) => (
            <li key={item.id} className="lg:border-b lg:border-navy-900/10">
              <MenuCard item={item} />
            </li>
          ))}
        </ul>

        {items.length === 0 && (
          <div className="mx-auto mt-6 max-w-md rounded-3xl bg-cream-50 p-10 text-center ring-1 ring-ink-900/[0.06]">
            <p className="font-display text-xl font-semibold text-navy-900">Nothing matches “{query}”.</p>
            <p className="mt-2 text-ink-500">Try another word, or browse all items.</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setFilter("all");
              }}
              className="mt-6 rounded-full bg-navy-800 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-700"
            >
              Show everything
            </button>
          </div>
        )}
      </div>
      <CartBar />
    </section>
  );
}
