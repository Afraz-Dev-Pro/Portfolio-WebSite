"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = new Lenis({ duration: reduceMotion ? 0 : 1.05, smoothWheel: !reduceMotion, wheelMultiplier: 0.9, anchors: true });
    const updateScrollTrigger = () => ScrollTrigger.update();
    const raf = (time: number) => lenis.raf(time * 1000);
    const handleScrollRequest = (event: Event) => {
      const id = (event as CustomEvent<string>).detail;
      const target = document.getElementById(id);
      if (target) lenis.scrollTo(target, { immediate: reduceMotion });
    };

    lenis.on("scroll", updateScrollTrigger);
    window.addEventListener("portfolio:scroll-to", handleScrollRequest);
    gsap.ticker.lagSmoothing(0);
    gsap.ticker.add(raf);

    return () => {
      window.removeEventListener("portfolio:scroll-to", handleScrollRequest);
      lenis.off("scroll", updateScrollTrigger);
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return children;
}
