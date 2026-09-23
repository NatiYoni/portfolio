"use client";

import { useSyncExternalStore } from "react";

function subscribe(query: string, callback: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

/** Tracks a CSS media query. Returns `false` during server rendering. */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (callback) => subscribe(query, callback),
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** True when the visitor has a precise pointer such as a mouse or trackpad. */
export function useFinePointer(): boolean {
  return useMediaQuery("(pointer: fine)");
}

/**
 * Hydration-safe reduced-motion flag: `false` on the server and during
 * hydration, then the real preference. Use it when the value changes what is
 * rendered; use motion's `useReducedMotion` for animation props only.
 */
export function usePrefersReducedMotion(): boolean {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}
