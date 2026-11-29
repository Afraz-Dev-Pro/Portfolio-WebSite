"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import type { Certification } from "@/lib/portfolio-types";

export function CertCard({ cert }: { cert: Certification }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => { await navigator.clipboard.writeText(cert.credentialId); setCopied(true); window.setTimeout(() => setCopied(false), 1800); };
  return <article className="cert-card" style={{ "--issuer-color": cert.color } as React.CSSProperties}><div className="cert-mark">{cert.issuer.split(" ").map((x) => x[0]).slice(0, 2).join("")}</div><div className="cert-body"><div className="cert-meta"><span>{cert.issuer}</span><span>{cert.issued}</span></div><h3>{cert.title}</h3><div className="credential"><span>ID / {cert.credentialId}</span><button onClick={copy} aria-label="Copy credential ID">{copied ? <Check size={14} /> : <Copy size={14} />}<span>{copied ? "Copied" : "Copy"}</span></button></div><div className="skill-list">{cert.skills.map((skill) => <span key={skill} className="cert-tag">{skill}</span>)}</div></div></article>;
}
