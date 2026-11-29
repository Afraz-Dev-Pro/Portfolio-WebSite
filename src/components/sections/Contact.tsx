"use client";

import { useRef, useState } from "react";
import { ArrowDownRight, ArrowUpRight, Check, Copy, Code2, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/lib/constants";
import { useMagnetic } from "@/hooks/useMagnetic";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const emailRef = useRef<HTMLAnchorElement>(null);
  useMagnetic(emailRef, 0.12);
  const copy = async () => { await navigator.clipboard.writeText(PROFILE.email); setCopied(true); window.setTimeout(() => setCopied(false), 1800); };
  return <footer className="contact-section" id="contact"><div className="page-wrap"><div className="contact-top"><span>05 / CONTACT</span><span>KOLKATA · IST</span></div><div className="contact-main"><p className="eyebrow">HAVE A GOOD PROBLEM?</p><h2>Let&apos;s make<br /><em>something useful.</em></h2><p className="contact-intro">Open to thoughtful product work, engineering roles, and conversations with people who care how things are made.</p><div className="contact-actions"><a ref={emailRef} data-magnetic className="contact-email" href={`mailto:${PROFILE.email}`}><Mail size={18} />{PROFILE.email}<ArrowUpRight size={18} /></a><button className="copy-email" onClick={copy} aria-label="Copy email address">{copied ? <Check size={16} /> : <Copy size={16} />}{copied ? "Copied" : "Copy email"}</button></div></div><div className="contact-bottom"><a className="footer-mark" href="#top">{PROFILE.monogram}<ArrowDownRight size={15} /></a><div className="social-links"><a className="linkedin-feature" href={PROFILE.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} aria-hidden="true" />Connect on LinkedIn<ArrowUpRight size={13} aria-hidden="true" /></a><a href={PROFILE.github} target="_blank" rel="noreferrer"><Code2 size={17} aria-hidden="true" />GitHub<ArrowUpRight size={13} aria-hidden="true" /></a></div><p>© 2026 Afraz Ahamed<br />Designed & engineered with intention.</p></div></div></footer>;
}
