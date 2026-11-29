import { Crosshair, MoveUpRight } from "lucide-react";
import { PROFILE } from "@/lib/constants";
import { TextReveal } from "@/components/ui/TextReveal";
import { SiliconMind } from "@/components/three/SiliconMind";

export function Hero() {
  return <section className="hero" id="top"><div className="hero-inner page-wrap">
    <div className="hero-topline"><span>PORTFOLIO / 2026</span><span><i /> AVAILABLE FOR SELECT WORK</span></div>
    <div className="hero-stage" id="hero-3d-stage">
      <SiliconMind />
      <div className="stage-coordinate coordinate-a">01° 19&apos; N<br />103° 51&apos; E</div><div className="stage-coordinate coordinate-b">FIG. 01 / SYSTEMS</div>
      <div className="stage-cross"><Crosshair size={16} /><span>THE SILICON MIND<br />[ SYSTEM 01 ]</span></div><span className="stage-axis">X—XII / CORE ARCHITECTURE</span>
    </div>
    <div className="hero-bottom"><div className="hero-title-wrap"><p className="hero-index"><span>01 / ENGINEER & FOUNDER</span><span>INDEPENDENT PRACTICE</span></p><h1 aria-label="Afraz Ahamed"><TextReveal text="Afraz Ahamed" /><span className="title-period" aria-hidden="true">.</span></h1><div className="hero-subline"><p>{PROFILE.tagline}</p><span className="hero-rule" /><span className="hero-location">{PROFILE.location}</span></div></div><div className="hero-aside"><p>Building thoughtful software for the places we live, learn, and work.</p><a href={PROFILE.github} target="_blank" rel="noreferrer">View GitHub <MoveUpRight size={15} /></a></div>
      <div className="hero-footer"><div className="hero-pills"><span className="hero-pill"><span className="tiny-icon">H</span>{PROFILE.university}</span><span className="hero-pill work-pill"><i />Open to Work</span></div></div>
    </div>
  </div></section>;
}
