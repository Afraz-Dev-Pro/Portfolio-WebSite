"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function IrisReveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const animation = gsap.fromTo(element,
      { clipPath: "inset(5% 5% 5% 5% round 26px)" },
      { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", scrollTrigger: { trigger: element, start: "top 88%", end: "top 42%", scrub: 0.7 } },
    );
    return () => { animation.scrollTrigger?.kill(); animation.kill(); };
  }, []);
  return <div ref={ref} className={className}>{children}</div>;
}
