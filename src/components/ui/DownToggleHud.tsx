"use client";

import { ArrowDown, ArrowUp, ArrowUpRight, ChevronUp, CircleDot, Eye, Layers2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { scrollToSection } from "@/hooks/useSmoothScroll";

const destinations = [["About", "about"], ["Projects", "projects"], ["Skills", "skills"], ["Certifications", "certifications"], ["Contact", "contact"]];

type Props = { mode: "scroll" | "inspect"; onModeChange: (mode: "scroll" | "inspect") => void; exploded: boolean; onExplode: () => void; inspectAvailable: boolean };

export function DownToggleHud({ mode, onModeChange, exploded, onExplode, inspectAvailable }: Props) {
  const [open, setOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [contactVisible, setContactVisible] = useState(false);
  useEffect(() => {
    const update = () => setShowBackToTop(window.scrollY > window.innerHeight);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    const contact = document.getElementById("contact");
    if (!contact || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setContactVisible(entry.isIntersecting), { threshold: 0.02 });
    observer.observe(contact);
    return () => observer.disconnect();
  }, []);
  if (contactVisible) return null;
  return <div className="down-toggle-hud" role="group" aria-label="Silicon Mind controls">
    {open && <div className="hud-destinations">{destinations.map(([name, id], index) => <button key={id} onClick={() => { scrollToSection(id); setOpen(false); }}><span>0{index + 1}</span>{name}<ArrowUpRight size={14} /></button>)}</div>}
    <div className="hud-controls"><span className="hud-label"><CircleDot size={13} /> SILICON MIND</span><div className="hud-mode" role="group" aria-label="3D scene mode"><button aria-label="Scroll sync mode" title="Scroll sync mode" className={mode === "scroll" ? "active" : ""} onClick={() => onModeChange("scroll")}><Layers2 size={13} /><span>Scroll Sync</span></button><button aria-label="3D inspect mode" disabled={!inspectAvailable} title={!inspectAvailable ? "3D inspection is unavailable on this device" : "3D inspect mode: drag to rotate"} className={`${mode === "inspect" ? "active" : ""} ${!inspectAvailable ? "unavailable" : ""}`} onClick={() => onModeChange("inspect")}><Eye size={13} /><span>3D Inspect</span></button></div><button className="hud-explode" aria-label={exploded ? "Assemble processor" : "Explode processor"} title={exploded ? "Assemble processor" : "Explode processor"} onClick={onExplode}><span className="hud-explode-label">{exploded ? "Assemble" : "Explode"}</span><span className="hud-explode-icon">{exploded ? <Layers2 size={14} /> : <ArrowUpRight size={14} />}</span></button><button className="hud-nav-toggle" aria-label={open ? "Go to, close section navigation" : "Go to, open section navigation"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={16} /> : <><span>Go to</span><ChevronUp size={16} /></>}</button></div>
    {showBackToTop && <button className="back-to-top" aria-label="Back to top" title="Back to top" onClick={() => scrollToSection("top")}><ArrowUp size={17} /></button>}
    <button className="hud-down" aria-label="Scroll to about section" onClick={() => scrollToSection("about")}><ArrowDown size={15} /></button>
  </div>;
}
