"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROJECTS, type Project } from "@/lib/constants";
import { ProjectCard } from "@/components/ui/ProjectCard";

export function ProjectsGallery({ onSelect }: { onSelect: (project: Project) => void }) {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !viewport || !track || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(min-width: 768px)", () => {
      const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: viewport,
          start: "top top+=105",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
      return () => tween.kill();
    });
    return () => media.revert();
  }, []);

  return <section ref={sectionRef} className="projects-gallery" aria-label="Full project archive">
    <div className="gallery-heading"><div><p className="eyebrow">THE FULL ARCHIVE / 06</p><h3>From the workbench.</h3></div><span>SCROLL TO MOVE <i>→</i></span></div>
    <div className="gallery-viewport" ref={viewportRef}>
      <div className="project-track" ref={trackRef}>{PROJECTS.map((project, index) => <div className="track-item" key={project.slug}><span className="track-number">0{index + 1} / {project.language.toUpperCase()}</span><ProjectCard project={project} onSelect={onSelect} /></div>)}</div>
    </div>
    <div className="gallery-progress-label">SIX SYSTEMS / ONE PRACTICE</div>
  </section>;
}
