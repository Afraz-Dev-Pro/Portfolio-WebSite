import { ArrowUpRight, Code2, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { PROFILE } from "@/lib/constants";
import { BentoCard } from "@/components/ui/BentoCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  return <section className="section page-wrap" id="about"><SectionHeading number="01" eyebrow="A little context" title="Built for real life." note="Practical engineering, with room to care about the details." />
    <div className="bento-grid"><BentoCard className="bio-card"><div className="card-topline"><span>01 / THE PRACTICE</span><Code2 size={17} /></div><h3>Useful systems<br />with a point of view.</h3><p>{PROFILE.bio}</p><div className="founder-note"><span className="note-mark">C/OS</span><span><b>Founder & CEO</b><small>CampusOS · Student-built, production-minded</small></span><ArrowUpRight size={17} /></div></BentoCard>
      <BentoCard className="activity-card"><div className="card-topline"><span>02 / OPEN SOURCE</span><span className="activity-live"><i />BUILDING IN PUBLIC</span></div><div className="contrib-visual"><div className="contrib-copy"><p>Consistency<br />over ceremony.</p><span>GitHub activity snapshot</span></div><div className="contrib-grid" aria-hidden="true">{Array.from({ length: 84 }, (_, i) => <i key={i} style={{ "--cell": (i * 17 + i % 7 * 5) % 4 } as React.CSSProperties} />)}</div></div><div className="metric-row">{[[PROFILE.metrics.contributions, "contributions"], [PROFILE.metrics.repositories, "repositories"], [PROFILE.metrics.stars, "stars"]].map(([value, label]) => <div key={label}><b>{value}</b><span>{label}</span></div>)}</div></BentoCard>
      <BentoCard className="education-card"><div className="card-topline"><span>03 / CURRENTLY</span><MapPin size={17} /></div><p className="card-overline">COMPUTER SCIENCE</p><h3>{PROFILE.university}</h3><p className="muted-line">Kolkata, West Bengal, India</p><div className="education-stamp" aria-hidden="true">HIT<br /><span>IN</span></div></BentoCard>
      <BentoCard className="ethos-card"><div className="card-topline"><span>04 / ENGINEERING ETHOS</span><ShieldCheck size={17} /></div><h3>Small promises.<br /><em>Kept reliably.</em></h3><div className="ethos-list"><span><b>01</b> Offline-first by design</span><span><b>02</b> Privacy by default</span><span><b>03</b> CI/CD, automated</span></div><Sparkles className="ethos-spark" size={20} /></BentoCard>
    </div>
  </section>;
}
