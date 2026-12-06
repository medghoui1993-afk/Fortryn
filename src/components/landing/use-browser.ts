"use client";

import { useSyncExternalStore } from "react";

const RM = "(prefers-reduced-motion: reduce)";

/** True when the visitor asked the OS for less motion. */
export function useReducedMotion() {
  return useSyncExternalStore(
    (cb) => {
      const m = matchMedia(RM);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => matchMedia(RM).matches,
    () => false,
  );
}

/** Hero A/B concept, set on <html data-hero> by the inline script in the layout. */
export function useHeroConcept(): 1 | 2 {
  return useSyncExternalStore(
    () => () => {},
    () => (document.documentElement.dataset.hero === "2" ? 2 : 1),
    () => 1,
  );
}
