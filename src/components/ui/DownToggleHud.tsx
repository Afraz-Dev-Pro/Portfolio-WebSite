"use client";

import { ArrowDown, ArrowUp, ArrowUpRight, ChevronUp, CircleDot, Eye, Layers2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { scrollToSection } from "@/hooks/useSmoothScroll";

const destinations = [["About", "about"], ["Projects", "projects"], ["Skills", "skills"], ["Certifications", "certifications"], ["Contact", "contact"]];

type Props = { mode: "scroll" | "inspect"; onModeChange: (mode: "scroll" | "inspect") => void; exploded: boolean; onExplode: () => void; inspectAvailable: boolean };

export function DownToggleHud({ mode, onModeChange, exploded, onExplode, inspectAvailable }: Props) {
  const [open, setOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  useEffect(() => {
    const update = () => setShowBackToTop(window.scrollY > window.innerHeight);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return <div className="down-toggle-hud" role="group" aria-label="Silicon Mind controls">
    {open && <div className="hud-destinations">{destinations.map(([name, id], index) => <button key={id} onClick={() => { scrollToSection(id); setOpen(false); }}><span>0{index + 1}</span>{name}<ArrowUpRight size={14} /></button>)}</div>}
    <div className="hud-controls"><span className="hud-label"><CircleDot size={13} /> SILICON MIND</span><div className="hud-mode" role="group" aria-label="3D scene mode"><button className={mode === "scroll" ? "active" : ""} onClick={() => onModeChange("scroll")}><Layers2 size={13} />Scroll Sync</button><button disabled={!inspectAvailable} title={!inspectAvailable ? "3D inspection is available on desktop" : undefined} className={`${mode === "inspect" ? "active" : ""} ${!inspectAvailable ? "unavailable" : ""}`} onClick={() => onModeChange("inspect")}><Eye size={13} />3D Inspect</button></div><button className="hud-explode" onClick={onExplode}>{exploded ? "Assemble" : "Explode"}<span>{exploded ? <Layers2 size={14} /> : <ArrowUpRight size={14} />}</span></button><button className="hud-nav-toggle" aria-label={open ? "Go to, close section navigation" : "Go to, open section navigation"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={16} /> : <><span>Go to</span><ChevronUp size={16} /></>}</button></div>
    {showBackToTop && <button className="back-to-top" aria-label="Back to top" title="Back to top" onClick={() => scrollToSection("top")}><ArrowUp size={17} /></button>}
    <button className="hud-down" aria-label="Scroll to about section" onClick={() => scrollToSection("about")}><ArrowDown size={15} /></button>
  </div>;
}
