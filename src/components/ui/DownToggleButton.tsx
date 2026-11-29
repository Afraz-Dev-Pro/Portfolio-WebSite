"use client";

import { useState } from "react";
import { ArrowDown, ArrowUpRight, X } from "lucide-react";
import { scrollToSection } from "@/hooks/useSmoothScroll";

const links = [["About", "about"], ["Projects", "projects"], ["Skills", "skills"], ["Certifications", "certifications"], ["Contact", "contact"]];

export function DownToggleButton() {
  const [open, setOpen] = useState(false);
  const jump = (id: string) => { scrollToSection(id); setOpen(false); };
  return <div className="jump-wrap">
    {open && <div className="jump-menu" aria-label="Quick navigation">{links.map(([label, id], i) => <button key={id} onClick={() => jump(id)}><span>0{i + 1}</span>{label}<ArrowUpRight size={15} /></button>)}</div>}
    <button className="jump-button" aria-expanded={open} aria-label={open ? "Close quick navigation" : "Explore sections"} onClick={() => { if (!open) jump("about"); setOpen(!open); }}><span>{open ? "Close index" : "Explore the work"}</span><span className="jump-icon">{open ? <X size={17} /> : <ArrowDown size={17} />}</span></button>
  </div>;
}
