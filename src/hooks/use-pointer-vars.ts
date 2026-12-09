"use client";

import { useCallback, useEffect, useRef, type PointerEvent } from "react";

/**
 * Cursor-following light without React re-renders: writes the pointer
 * position to `--mx` / `--my` (px, relative to the element, rAF-batched) and
 * toggles `--spotlight-opacity` on enter/leave. Consumed in CSS by the
 * `spotlight` and `sheen` utilities. Touch pointers are ignored, so there is
 * no stuck highlight after a tap.
 */
export function usePointerVars<T extends HTMLElement>() {
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const onPointerMove = useCallback((event: PointerEvent<T>) => {
    if (event.pointerType === "touch") return;
    const node = event.currentTarget;
    const { clientX, clientY } = event;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const rect = node.getBoundingClientRect();
      node.style.setProperty("--mx", `${clientX - rect.left}px`);
      node.style.setProperty("--my", `${clientY - rect.top}px`);
    });
  }, []);

  const onPointerEnter = useCallback((event: PointerEvent<T>) => {
    if (event.pointerType === "touch") return;
    event.currentTarget.style.setProperty("--spotlight-opacity", "1");
  }, []);

  const onPointerLeave = useCallback((event: PointerEvent<T>) => {
    event.currentTarget.style.setProperty("--spotlight-opacity", "0");
  }, []);

  return { onPointerMove, onPointerEnter, onPointerLeave };
}
