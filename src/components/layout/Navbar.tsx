"use client";

import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/lib/constants";
import { scrollToSection } from "@/hooks/useSmoothScroll";

const links = [["About", "about"], ["Projects", "projects"], ["Skills", "skills"], ["Credentials", "certifications"], ["Contact", "contact"]];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const jump = (id: string) => { scrollToSection(id); setOpen(false); };
  return <>
    <header className="site-nav"><a className="wordmark" href="#top" aria-label="Afraz Ahamed home"><span className="status-dot" />{PROFILE.monogram}</a><nav aria-label="Main navigation">{links.map(([label, id], i) => <button key={id} onClick={() => jump(id)}><span>0{i + 1}</span>{label}</button>)}</nav><a className="nav-cta" href={`mailto:${PROFILE.email}`}>Let&apos;s talk <ArrowUpRight size={15} /></a><button className="mobile-menu-button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></header>
    {open && <div className="mobile-drawer"><p className="eyebrow">INDEX / 2026</p>{links.map(([label, id], i) => <button key={id} onClick={() => jump(id)}><span>0{i + 1}</span>{label}<ArrowUpRight /></button>)}<p className="drawer-note">Independent engineering<br />Kolkata, India</p></div>}
  </>;
}
