"use client";

import { useState } from "react";
import { PROJECTS, type Project } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { ProjectsGallery } from "@/components/sections/ProjectsGallery";
import { IrisReveal } from "@/components/ui/IrisReveal";

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const featured = PROJECTS.filter((p) => p.featured);
  return <section className="section projects-section" id="projects"><div className="page-wrap"><SectionHeading number="02" eyebrow="Selected systems" title="Made to be used." note="Products, tools, and experiments shaped around a real need." />
    <div className="featured-projects">{featured.map((project, i) => <div key={project.slug} className="featured-wrap"><p className="featured-index">FEATURE {String(i + 1).padStart(2, "0")} <span>/{project.language.toUpperCase()}</span></p><IrisReveal className="iris-card"><ProjectCard project={project} featured onSelect={setSelected} /></IrisReveal></div>)}</div>
    <ProjectsGallery onSelect={setSelected} />
  </div><ProjectModal project={selected} onClose={() => setSelected(null)} /></section>;
}
