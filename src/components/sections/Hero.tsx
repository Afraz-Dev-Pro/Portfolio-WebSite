import { ArrowDownRight, Crosshair, MoveUpRight } from "lucide-react";
import { PROFILE } from "@/lib/constants";
import { DownToggleButton } from "@/components/ui/DownToggleButton";

export function Hero() {
  return <section className="hero" id="top"><div className="hero-inner page-wrap">
    <div className="hero-topline"><span>PORTFOLIO / 2026</span><span><i /> AVAILABLE FOR SELECT WORK</span></div>
    <div className="hero-stage" id="hero-3d-stage" aria-label="Reserved stage for the Silicon Mind interactive model">
      <div className="stage-coordinate coordinate-a">01° 19&apos; N<br />103° 51&apos; E</div><div className="stage-coordinate coordinate-b">FIG. 01 / SYSTEMS</div>
      <svg className="blueprint" viewBox="0 0 720 340" role="img" aria-label="Blueprint drawing of a computer processor"><g fill="none" stroke="currentColor" strokeWidth=".75"><path d="M255 70h210v200H255z M275 90h170v160H275z M300 115h120v110H300z"/><path d="M235 90h20m210 0h20M235 120h20m210 0h20M235 150h20m210 0h20M235 180h20m210 0h20M235 210h20m210 0h20M235 240h20m210 0h20"/><path d="M280 50v20m30-20v20m30-20v20m30-20v20m30-20v20m30-20v20M280 270v20m30-20v20m30-20v20m30-20v20m30-20v20m30-20v20"/><path d="M360 40v260M220 170h280" strokeDasharray="2 5"/><circle cx="360" cy="170" r="94" strokeDasharray="1 5"/><circle cx="360" cy="170" r="136" strokeDasharray="2 8"/></g><g fill="currentColor"><circle cx="360" cy="170" r="3"/><circle cx="255" cy="70" r="2"/><circle cx="465" cy="270" r="2"/></g></svg>
      <div className="stage-cross"><Crosshair size={16} /><span>THE SILICON MIND<br />[ SYSTEM 01 ]</span></div><span className="stage-axis">X—XII / CORE ARCHITECTURE</span>
    </div>
    <div className="hero-bottom"><div className="hero-title-wrap"><p className="hero-index"><span>01 / ENGINEER & FOUNDER</span><span>INDEPENDENT PRACTICE</span></p><h1>Afraz<br className="mobile-break" /> Ahamed<span className="title-period">.</span></h1><div className="hero-subline"><p>{PROFILE.tagline}</p><span className="hero-rule" /><span className="hero-location">{PROFILE.location}</span></div></div><div className="hero-aside"><p>Building thoughtful software for the places we live, learn, and work.</p><a href={PROFILE.github} target="_blank" rel="noreferrer">View GitHub <MoveUpRight size={15} /></a></div>
      <div className="hero-footer"><div className="hero-pills"><span className="hero-pill"><span className="tiny-icon">H</span>{PROFILE.university}</span><span className="hero-pill work-pill"><i />Open to Work</span></div><DownToggleButton /><a className="hero-scroll" href="#about"><ArrowDownRight size={15} />SCROLL TO EXPLORE</a></div>
    </div>
  </div></section>;
}
