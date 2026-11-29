"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export function useSmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true, wheelMultiplier: 0.9, anchors: true });
    const handleScrollRequest = (event: Event) => {
      const id = (event as CustomEvent<string>).detail;
      const target = document.getElementById(id);
      if (target) lenis.scrollTo(target);
    };
    window.addEventListener("portfolio:scroll-to", handleScrollRequest);
    let frame = 0;
    const raf = (time: number) => { lenis.raf(time); frame = requestAnimationFrame(raf); };
    frame = requestAnimationFrame(raf);
    return () => { window.removeEventListener("portfolio:scroll-to", handleScrollRequest); cancelAnimationFrame(frame); lenis.destroy(); };
  }, []);
}

export function scrollToSection(id: string) {
  window.dispatchEvent(new CustomEvent("portfolio:scroll-to", { detail: id }));
}
