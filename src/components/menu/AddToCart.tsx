"use client";

import { Minus, Plus } from "lucide-react";
import { CART_MAX_QTY, useCart } from "@/lib/cart-store";
import { cn } from "@/lib/format";

type Props = { id: string; name: string; disabled?: boolean; className?: string };

/** "Add" turns into a quantity stepper once the item is in the order. */
export function AddToCart({ id, name, disabled, className }: Props) {
  const { qtyOf, add, setQty } = useCart();
  const qty = qtyOf(id);

  if (qty === 0) {
    return (
      <button
        type="button"
        disabled={disabled}
        onClick={() => add(id)}
        aria-label={`Add ${name} to order`}
        className={cn(
          "inline-flex h-10 items-center gap-1.5 rounded-full bg-navy-800 pl-3 pr-4 text-sm font-semibold text-white transition-colors hover:bg-navy-700 disabled:opacity-40",
          className,
        )}
      >
        <Plus className="size-4" aria-hidden="true" />
        Add
      </button>
    );
  }

  return (
    <div className={cn("inline-flex h-10 items-center rounded-full bg-navy-50 p-1 text-navy-900 ring-1 ring-inset ring-navy-800/15", className)} role="group" aria-label={`${name} quantity`}>
      <button
        type="button"
        onClick={() => setQty(id, qty - 1)}
        aria-label={qty === 1 ? `Remove ${name}` : `Decrease ${name}`}
        className="grid size-8 place-items-center rounded-full transition-colors hover:bg-white"
      >
        <Minus className="size-4" aria-hidden="true" />
      </button>
      <span className="min-w-7 text-center text-sm font-semibold tabular-nums" aria-live="polite">
        {qty}
      </span>
      <button
        type="button"
        onClick={() => add(id)}
        disabled={qty >= CART_MAX_QTY}
        aria-label={`Increase ${name}`}
        className="grid size-8 place-items-center rounded-full transition-colors hover:bg-white disabled:opacity-40"
      >
        <Plus className="size-4" aria-hidden="true" />
      </button>
    </div>
  );
}
