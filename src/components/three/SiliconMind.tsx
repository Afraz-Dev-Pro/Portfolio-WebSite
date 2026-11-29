"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DownToggleHud } from "@/components/ui/DownToggleHud";
import { SiliconMindFallback2D } from "@/components/three/SiliconMindFallback2D";

type Mode = "scroll" | "inspect";

const Scene = dynamic(() => import("@/components/three/SiliconMindScene"), {
  ssr: false,
  loading: () => <div className="silicon-loading" aria-label="Loading Silicon Mind scene"><span>AFRAZ.SYS / INITIALIZING</span></div>,
});

export function SiliconMind() {
  const stageRef = useRef<HTMLDivElement>(null);
  const scrollProgress = useRef(0);
  const progressRef = useRef(0);
  const manualValue = useRef(0);
  const manualOverride = useRef(false);
  const [mode, setMode] = useState<Mode>("scroll");
  const [exploded, setExploded] = useState(false);
  const [useFallback, setUseFallback] = useState(true);

  useEffect(() => {
    const canvas = document.createElement("canvas");
    let hasWebGL = false;
    try { hasWebGL = Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl")); } catch { hasWebGL = false; }
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lowConcurrency = typeof navigator.hardwareConcurrency === "number" && navigator.hardwareConcurrency < 4;
    const frame = requestAnimationFrame(() => setUseFallback(coarsePointer || lowConcurrency || prefersReducedMotion || !hasWebGL));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    gsap.registerPlugin(ScrollTrigger);
    const trigger = ScrollTrigger.create({
      trigger: stage.closest(".hero") ?? stage,
      start: "top top",
      end: "bottom top",
      onUpdate: (self) => {
        const next = self.progress;
        scrollProgress.current = next;
        if (!manualOverride.current) {
          progressRef.current = next;
          setExploded(next > 0.52);
        }
      },
    });
    const resumeScrollSync = () => {
      manualOverride.current = false;
      progressRef.current = scrollProgress.current;
      setExploded(scrollProgress.current > 0.52);
    };
    const handleKeyScroll = (event: KeyboardEvent) => {
      if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(event.key)) resumeScrollSync();
    };
    window.addEventListener("wheel", resumeScrollSync, { passive: true });
    window.addEventListener("touchmove", resumeScrollSync, { passive: true });
    window.addEventListener("keydown", handleKeyScroll);
    window.addEventListener("portfolio:scroll-to", resumeScrollSync);
    ScrollTrigger.refresh();
    return () => {
      window.removeEventListener("wheel", resumeScrollSync);
      window.removeEventListener("touchmove", resumeScrollSync);
      window.removeEventListener("keydown", handleKeyScroll);
      window.removeEventListener("portfolio:scroll-to", resumeScrollSync);
      trigger.kill();
    };
  }, []);

  const toggleExplode = () => {
    const next = !exploded;
    setExploded(next);
    manualValue.current = next ? 1 : 0;
    manualOverride.current = true;
    progressRef.current = manualValue.current;
  };

  return <>
    <div ref={stageRef} className={`silicon-mind-stage ${mode === "inspect" ? "is-inspecting" : ""}`} role="group" aria-label="Interactive Silicon Mind processor model">
      <div className={`silicon-canvas-wrap ${mode === "inspect" ? "inspect-enabled" : ""}`}>
        {useFallback !== false ? <SiliconMindFallback2D progressRef={progressRef} /> : <Scene progressRef={progressRef} mode={mode} />}
      </div>
      <span className="scene-status"><i />{useFallback !== false ? "LIGHTWEIGHT / 2D" : "PROCEDURAL SCENE / WEBGL"}</span>
      {mode === "inspect" && <span className="inspect-hint">DRAG TO ROTATE · SCROLL TO EXPLORE</span>}
    </div>
    <DownToggleHud mode={mode} onModeChange={setMode} exploded={exploded} onExplode={toggleExplode} inspectAvailable={useFallback === false} />
  </>;
}
