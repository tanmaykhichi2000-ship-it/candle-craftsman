"use client";

import { useSyncExternalStore } from "react";
import type { Line } from "./types";

/* Cart, wishlist and coupon live in the browser; prices are always re-checked on the server. */
type State = { lines: Line[]; wishlist: string[]; coupon: string; cartOpen: boolean; quick: string | null; added: number; ready: boolean };

const KEY = "cc-store-v1";
const EMPTY: State = { lines: [], wishlist: [], coupon: "", cartOpen: false, quick: null, added: 0, ready: false };

let state = EMPTY;
const listeners = new Set<() => void>();

function load() {
  if (state.ready || typeof window === "undefined") return;
  let saved: Partial<State> = {};
  try {
    saved = JSON.parse(localStorage.getItem(KEY) ?? "{}");
  } catch {
    /* storage unavailable: start empty */
  }
  state = {
    ...state,
    lines: Array.isArray(saved.lines) ? saved.lines.filter((l) => typeof l?.id === "string" && l.qty > 0) : [],
    wishlist: Array.isArray(saved.wishlist) ? saved.wishlist.filter((s) => typeof s === "string") : [],
    coupon: typeof saved.coupon === "string" ? saved.coupon : "",
    ready: true,
  };
}

function set(next: Partial<State>) {
  load();
  state = { ...state, ...next };
  try {
    localStorage.setItem(KEY, JSON.stringify({ lines: state.lines, wishlist: state.wishlist, coupon: state.coupon }));
  } catch {
    /* ignore */
  }
  listeners.forEach((l) => l());
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  // Another tab changed the cart: read it again.
  const sync = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    state = { ...state, ready: false };
    load();
    listener();
  };
  window.addEventListener("storage", sync);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", sync);
  };
};

export function useStore() {
  return useSyncExternalStore(
    subscribe,
    () => {
      load();
      return state;
    },
    () => EMPTY,
  );
}

const clamp = (qty: number) => Math.max(1, Math.min(20, Math.floor(qty)));

export const store = {
  add(id: string, qty = 1, open = true) {
    load();
    const found = state.lines.some((l) => l.id === id);
    const lines = found
      ? state.lines.map((l) => (l.id === id ? { ...l, qty: clamp(l.qty + qty) } : l))
      : [...state.lines, { id, qty: clamp(qty) }];
    set({ lines, added: state.added + 1, cartOpen: open, quick: null });
  },
  setQty(id: string, qty: number) {
    load();
    set({ lines: qty <= 0 ? state.lines.filter((l) => l.id !== id) : state.lines.map((l) => (l.id === id ? { ...l, qty: clamp(qty) } : l)) });
  },
  clear: () => set({ lines: [], coupon: "" }),
  setCoupon: (coupon: string) => set({ coupon }),
  toggleWish(slug: string) {
    load();
    set({ wishlist: state.wishlist.includes(slug) ? state.wishlist.filter((s) => s !== slug) : [...state.wishlist, slug] });
  },
  openCart: () => set({ cartOpen: true }),
  closeCart: () => set({ cartOpen: false }),
  quickView: (slug: string | null) => set({ quick: slug }),
};
