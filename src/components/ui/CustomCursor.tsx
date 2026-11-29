"use client";

import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const pointer = window.matchMedia("(pointer: fine)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setEnabled(pointer.matches && !reduceMotion.matches);
    sync();
    pointer.addEventListener("change", sync);
    reduceMotion.addEventListener("change", sync);
    return () => { pointer.removeEventListener("change", sync); reduceMotion.removeEventListener("change", sync); };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!ring || !label) return;
    document.body.classList.add("custom-cursor-enabled");
    let x = -100, y = -100, targetX = x, targetY = y, frame = 0;
    const move = (event: PointerEvent) => { targetX = event.clientX; targetY = event.clientY; };
    const over = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>("a, button, [data-cursor='project']") : null;
      ring.classList.toggle("is-active", Boolean(target));
      const project = target?.dataset.cursor === "project";
      label.classList.toggle("is-visible", Boolean(project));
    };
    const render = () => {
      x += (targetX - x) * 0.22; y += (targetY - y) * 0.22;
      ring.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      label.style.transform = `translate3d(${x + 15}px, ${y + 15}px, 0)`;
      frame = requestAnimationFrame(render);
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    frame = requestAnimationFrame(render);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("pointermove", move); window.removeEventListener("pointerover", over); document.body.classList.remove("custom-cursor-enabled"); };
  }, [enabled]);

  return enabled ? <div className="custom-cursor" aria-hidden="true"><div className="cursor-ring" ref={ringRef} /><span className="cursor-label" ref={labelRef}>View →</span></div> : null;
}
