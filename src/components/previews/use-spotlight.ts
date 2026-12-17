"use client";

import { useCallback, useRef, type PointerEvent } from "react";

/**
 * Feeds pointer coordinates to a `.spotlight` element as CSS variables.
 * Writes straight to the DOM, so tracking the pointer never re-renders.
 */
export function useSpotlight<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  const onPointerMove = useCallback((e: PointerEvent<T>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--y", `${e.clientY - rect.top}px`);
  }, []);

  return { ref, onPointerMove };
}
