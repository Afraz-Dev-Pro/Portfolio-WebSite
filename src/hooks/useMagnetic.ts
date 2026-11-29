"use client";

import { useEffect, type RefObject } from "react";

export function useMagnetic<T extends HTMLElement>(ref: RefObject<T | null>, strength = 0.16) {
  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(pointer: coarse)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (event: PointerEvent) => {
      const bounds = element.getBoundingClientRect();
      const dx = event.clientX - (bounds.left + bounds.width / 2);
      const dy = event.clientY - (bounds.top + bounds.height / 2);
      const distance = Math.hypot(dx, dy);
      if (distance < 1) return;
      if (distance > 95) return;
      const pull = Math.min(10, distance * strength);
      element.style.transform = `translate3d(${dx / distance * pull}px, ${dy / distance * pull}px, 0)`;
    };
    const reset = () => { element.style.transform = "translate3d(0, 0, 0)"; };
    element.addEventListener("pointermove", move);
    element.addEventListener("pointerleave", reset);
    return () => { element.removeEventListener("pointermove", move); element.removeEventListener("pointerleave", reset); reset(); };
  }, [ref, strength]);
}
