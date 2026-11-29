"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, type Project } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ProjectModal } from "@/components/ui/ProjectModal";

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const featured = PROJECTS.filter((p) => p.featured), others = PROJECTS.filter((p) => !p.featured);
  return <section className="section projects-section" id="projects"><div className="page-wrap"><SectionHeading number="02" eyebrow="Selected systems" title="Made to be used." note="Products, tools, and experiments shaped around a real need." />
    <div className="featured-projects">{featured.map((project, i) => <div key={project.slug} className="featured-wrap"><p className="featured-index">FEATURE {String(i + 1).padStart(2, "0")} <span>/{project.language.toUpperCase()}</span></p><ProjectCard project={project} featured onSelect={setSelected} /></div>)}</div>
    <div className="other-projects-heading"><p className="eyebrow">MORE FROM THE WORKBENCH</p><a href={`${PROJECTS[0].github.split("/Afraz-CampusOS")[0]}?tab=repositories`} target="_blank" rel="noreferrer">All repositories <ArrowUpRight size={15} /></a></div>
    <div className="other-projects">{others.map((project) => <ProjectCard key={project.slug} project={project} onSelect={setSelected} />)}</div>
  </div><ProjectModal project={selected} onClose={() => setSelected(null)} /></section>;
}
