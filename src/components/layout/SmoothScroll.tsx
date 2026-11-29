"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true, wheelMultiplier: 0.9, anchors: true });
    const updateScrollTrigger = () => ScrollTrigger.update();
    const raf = (time: number) => lenis.raf(time * 1000);
    const handleScrollRequest = (event: Event) => {
      const id = (event as CustomEvent<string>).detail;
      const target = document.getElementById(id);
      if (target) lenis.scrollTo(target);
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
