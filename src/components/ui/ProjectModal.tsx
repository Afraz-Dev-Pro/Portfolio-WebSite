"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Download, X } from "lucide-react";
import type { Project } from "@/lib/constants";
import { SkillBadge } from "@/components/ui/SkillBadge";

export function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const modalRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    if (!project) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab" || !modalRef.current) return;
      const items = modalRef.current.querySelectorAll<HTMLElement>("button, a[href]");
      const first = items[0]; const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    };
    window.addEventListener("keydown", key);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    modalRef.current?.querySelector<HTMLElement>("button")?.focus();
    return () => { window.removeEventListener("keydown", key); document.body.style.overflow = previousOverflow; previousFocus?.focus(); };
  }, [project, onClose]);
  return <AnimatePresence>{project && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
    <motion.section ref={modalRef} role="dialog" aria-modal="true" aria-labelledby="project-title" className="project-modal" initial={{ opacity: 0, y: reduceMotion ? 0 : 28, scale: reduceMotion ? 1 : .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: reduceMotion ? 0 : 18, scale: reduceMotion ? 1 : .98 }} transition={{ duration: reduceMotion ? 0.01 : .25 }}>
      <button className="modal-close" onClick={onClose} aria-label="Close case study"><X size={20} /></button>
      <div className="modal-meta"><span>{project.version}</span><span>{project.language}</span><span>★ {project.stars}</span></div>
      <h2 id="project-title">{project.title}</h2><p className="modal-tagline">{project.tagline}</p>
      {project.screenshot && <div className="modal-image"><Image src={project.screenshot} alt={`${project.title} app screenshot`} fill sizes="(max-width: 768px) 90vw, 760px" className="object-cover" /></div>}
      <p className="modal-description">{project.description}</p>
      <div className="modal-highlights">{project.highlights.map((item) => <div key={item}><span>↗</span>{item}</div>)}</div>
      <div className="skill-list">{project.tech.map((item) => <SkillBadge key={item}>{item}</SkillBadge>)}</div>
      <div className="modal-actions"><a className="button button-dark" href={project.github} target="_blank" rel="noreferrer">View repository <ArrowUpRight size={16} /></a>{project.apkUrl && <a className="button button-outline" href={project.apkUrl} target="_blank" rel="noreferrer"><Download size={16} /> Download / releases</a>}</div>
    </motion.section>
  </motion.div>}</AnimatePresence>;
}
