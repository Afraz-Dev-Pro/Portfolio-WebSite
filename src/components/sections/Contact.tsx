"use client";

import { useRef, useState } from "react";
import { ArrowDownRight, ArrowUpRight, Check, Copy, Code2, Mail } from "lucide-react";
import { PROFILE } from "@/lib/constants";
import { useMagnetic } from "@/hooks/useMagnetic";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const emailRef = useRef<HTMLAnchorElement>(null);
  useMagnetic(emailRef, 0.12);
  const copy = async () => { await navigator.clipboard.writeText(PROFILE.email); setCopied(true); window.setTimeout(() => setCopied(false), 1800); };
  return <footer className="contact-section" id="contact"><div className="page-wrap"><div className="contact-top"><span>05 / CONTACT</span><span>KOLKATA · IST</span></div><div className="contact-main"><p className="eyebrow">HAVE A GOOD PROBLEM?</p><h2>Let&apos;s make<br /><em>something useful.</em></h2><p className="contact-intro">Open to thoughtful product work, engineering roles, and conversations with people who care how things are made.</p><div className="contact-actions"><a ref={emailRef} data-magnetic className="contact-email" href={`mailto:${PROFILE.email}`}><Mail size={18} />{PROFILE.email}<ArrowUpRight size={18} /></a><a className="contact-email contact-email-secondary" href={`mailto:${PROFILE.alternateEmail}`}><Mail size={18} /><span>{PROFILE.alternateEmail}</span><ArrowUpRight size={18} /></a><button className="copy-email" onClick={copy} aria-label="Copy primary email address">{copied ? <Check size={16} /> : <Copy size={16} />}{copied ? "Copied" : "Copy primary email"}</button></div></div><div className="contact-bottom"><a className="footer-mark" href="#top">{PROFILE.monogram}<ArrowDownRight size={15} /></a><div className="social-links"><a className="linkedin-feature" href={PROFILE.linkedin} target="_blank" rel="noreferrer"><svg className="linkedin-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.95v5.66H9.37V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 .02-4.12 2.06 2.06 0 0 1-.02 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.78C.8 0 0 .77 0 1.72v20.56C0 23.23.8 24 1.78 24h20.44c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0" /></svg>Connect on LinkedIn<ArrowUpRight size={13} aria-hidden="true" /></a><a className="github-feature" href={PROFILE.github} target="_blank" rel="noreferrer"><Code2 size={17} aria-hidden="true" />View GitHub<ArrowUpRight size={13} aria-hidden="true" /></a></div><p>© 2026 Afraz Ahamed<br />Designed & engineered with intention.</p></div></div></footer>;
}
