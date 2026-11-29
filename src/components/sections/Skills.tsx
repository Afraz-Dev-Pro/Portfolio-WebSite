"use client";

import { useState } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { SKILLS } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillBadge } from "@/components/ui/SkillBadge";

const groups = Object.entries(SKILLS);

export function Skills() {
  const [active, setActive] = useState(0);
  return <section className="section skills-section" id="skills"><div className="page-wrap"><SectionHeading number="03" eyebrow="Materials & methods" title="Tools in practice." note="A working toolkit, gathered by building and shipping." />
    <div className="skills-layout"><div className="skills-index">{groups.map(([category], i) => <button key={category} className={active === i ? "active" : ""} onClick={() => setActive(i)} aria-expanded={active === i}><span>0{i + 1}</span>{category}{active === i ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}</button>)}</div><div className="skills-content" key={active}><div className="skills-content-top"><span>FIELD NOTES / 0{active + 1}</span><span>({String(groups[active][1].length).padStart(2, "0")})</span></div><h3>{groups[active][0]}</h3><div className="skills-tags">{groups[active][1].map((skill) => <SkillBadge key={skill}>{skill}</SkillBadge>)}</div><p>Applied across shipped products, personal tooling, and collaborative builds.</p></div></div>
    <div className="skill-summary"><span>ALSO COMFORTABLE WITH</span><div>Git · Android Studio · VS Code · Linux · Figma · Firebase Console · Supabase</div></div>
  </div></section>;
}
