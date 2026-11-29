"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, Star } from "lucide-react";
import type { Project } from "@/lib/constants";

export function ProjectCard({ project, featured = false, onSelect }: { project: Project; featured?: boolean; onSelect: (project: Project) => void }) {
  const [imageFailed, setImageFailed] = useState(false);
  return <button className={`project-card ${featured ? "project-featured" : ""}`} data-cursor="project" onClick={() => onSelect(project)} aria-label={`Open ${project.title} case study`}>
    <div className="project-visual">
      {project.screenshot && !imageFailed ? <Image src={project.screenshot} alt={`${project.title} interface preview`} fill sizes={featured ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"} className="project-image" onError={() => setImageFailed(true)} /> : <div className="project-fallback"><span className="fallback-mark">{project.title.slice(0, 2).toUpperCase()}</span><span className="fallback-line" /><span className="fallback-label">{project.language} / {project.version}</span></div>}
      <span className="project-open"><ArrowUpRight size={18} /></span>
    </div>
    <div className="project-copy"><div className="project-meta"><span>{project.version}</span><span><Star size={12} fill="currentColor" /> {project.stars}</span></div><h3>{project.title}</h3><p>{project.tagline}</p><div className="project-foot"><span className="language-dot" style={{ backgroundColor: project.languageColor }} />{project.language}<span className="project-foot-arrow">Open case study ↗</span></div></div>
  </button>;
}
