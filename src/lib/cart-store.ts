"use client";

import { useMemo, useSyncExternalStore } from "react";
import { menuById, type MenuItem } from "@/data/menu";

/**
 * Tiny persisted cart store (localStorage + useSyncExternalStore).
 * No context provider, no extra dependency, hydration-safe.
 */
type CartState = Readonly<Record<string, number>>;

const STORAGE_KEY = "hn-cart-v1";
const MAX_QTY = 20;
const EMPTY: CartState = Object.freeze({});

let state: CartState = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function sanitize(raw: unknown): CartState {
  if (!raw || typeof raw !== "object") return EMPTY;
  const next: Record<string, number> = {};
  for (const [id, qty] of Object.entries(raw as Record<string, unknown>)) {
    const item = menuById.get(id);
    if (item?.available && typeof qty === "number" && Number.isFinite(qty) && qty > 0) {
      next[id] = Math.min(MAX_QTY, Math.floor(qty));
    }
  }
  return Object.freeze(next);
}

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    state = sanitize(JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "{}"));
  } catch {
    state = EMPTY;
  }
}

function commit(next: CartState) {
  state = Object.freeze({ ...next });
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* storage unavailable (private mode) — cart still works in memory */
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  load();
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key !== STORAGE_KEY) return;
    try {
      state = sanitize(JSON.parse(e.newValue ?? "{}"));
    } catch {
      state = EMPTY;
    }
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

const getSnapshot = () => {
  load();
  return state;
};
const getServerSnapshot = () => EMPTY;

export const cartActions = {
  add(id: string, by = 1) {
    if (!menuById.get(id)?.available) return;
    commit({ ...state, [id]: Math.min(MAX_QTY, (state[id] ?? 0) + by) });
  },
  setQty(id: string, qty: number) {
    const next = { ...state };
    if (qty <= 0) delete next[id];
    else next[id] = Math.min(MAX_QTY, Math.floor(qty));
    commit(next);
  },
  remove(id: string) {
    const next = { ...state };
    delete next[id];
    commit(next);
  },
  clear() {
    commit(EMPTY);
  },
};

export type CartLine = { item: MenuItem; qty: number; lineTotal: number };

export function useCart() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return useMemo(() => {
    const lines: CartLine[] = [];
    for (const [id, qty] of Object.entries(snapshot)) {
      const item = menuById.get(id);
      if (item) lines.push({ item, qty, lineTotal: item.price * qty });
    }
    const count = lines.reduce((sum, l) => sum + l.qty, 0);
    const subtotal = lines.reduce((sum, l) => sum + l.lineTotal, 0);
    return { lines, count, subtotal, total: subtotal, qtyOf: (id: string) => snapshot[id] ?? 0, ...cartActions };
  }, [snapshot]);
}

export const CART_MAX_QTY = MAX_QTY;
