"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/lib/constants";
import { scrollToSection } from "@/hooks/useSmoothScroll";
import { useMagnetic } from "@/hooks/useMagnetic";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useReducedMotion } from "framer-motion";

const links = [["About", "about"], ["Projects", "projects"], ["Skills", "skills"], ["Credentials", "certifications"], ["Contact", "contact"]];

function NavItem({ label, id, index, onNavigate }: { label: string; id: string; index: number; onNavigate: (id: string) => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  useMagnetic(ref, 0.08);
  return <button ref={ref} data-magnetic onClick={() => onNavigate(id)}><span>0{index + 1}</span>{label}</button>;
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const drawerRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  useMagnetic(ctaRef, 0.18);
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); menuButtonRef.current?.focus(); }
      if (event.key === "Tab" && drawerRef.current) {
        const items = drawerRef.current.querySelectorAll<HTMLElement>("button, a[href]");
        const first = items[0]; const last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    drawerRef.current?.querySelector<HTMLElement>("button")?.focus();
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);
  const jump = (id: string) => { scrollToSection(id); setOpen(false); };
  return <>
    <header className="site-nav"><a className="wordmark" href="#top" aria-label="AFRAZ.SYS — Afraz Ahamed home"><span className="status-dot" />{PROFILE.monogram}</a><nav aria-label="Main navigation">{links.map(([label, id], i) => <NavItem key={id} label={label} id={id} index={i} onNavigate={jump} />)}</nav><div className="nav-actions"><ThemeToggle /><a ref={ctaRef} className="nav-cta" data-magnetic href={`mailto:${PROFILE.email}`}>Let&apos;s talk <ArrowUpRight size={15} /></a><button ref={menuButtonRef} className="mobile-menu-button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></div></header>
    <AnimatePresence>{open && <motion.div ref={drawerRef} id="mobile-navigation" className="mobile-drawer" initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduceMotion ? 0 : 14 }} transition={{ duration: reduceMotion ? 0.01 : 0.2 }}><p className="eyebrow">INDEX / 2026</p>{links.map(([label, id], i) => <button key={id} onClick={() => jump(id)}><span>0{i + 1}</span>{label}<ArrowUpRight /></button>)}<p className="drawer-note">Independent engineering<br />Kolkata, India</p><ThemeToggle /></motion.div>}</AnimatePresence>
  </>;
}
