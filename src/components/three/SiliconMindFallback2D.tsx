"use client";

import { useEffect, useRef } from "react";
import type { MutableRefObject } from "react";

export function SiliconMindFallback2D({ progressRef }: { progressRef: MutableRefObject<number> }) {
  const svgRef = useRef<SVGSVGElement>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      svgRef.current?.style.setProperty("--scene-progress", String(progressRef.current));
      frame = requestAnimationFrame(update);
    };
    frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
  }, [progressRef]);

  return <svg ref={svgRef} className="silicon-fallback" viewBox="0 0 720 380" role="img" aria-label="Two dimensional schematic of the Silicon Mind processor opening into a network">
    <g className="fallback-network" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M330 175C270 145 226 108 150 90"/><path d="M390 175c62-35 105-65 181-86"/><path d="M330 208c-65 35-105 68-176 93"/><path d="M390 208c59 33 104 66 178 86"/>
      <path className="fallback-trace" d="M330 175C270 145 226 108 150 90"/><path className="fallback-trace" d="M390 175c62-35 105-65 181-86"/><path className="fallback-trace" d="M330 208c-65 35-105 68-176 93"/><path className="fallback-trace" d="M390 208c59 33 104 66 178 86"/>
      <circle cx="145" cy="88" r="5" fill="currentColor"/><circle cx="577" cy="87" r="5" fill="currentColor"/><circle cx="150" cy="302" r="5" fill="currentColor"/><circle cx="572" cy="296" r="5" fill="currentColor"/>
    </g>
    <g className="fallback-nodes" fill="currentColor" fontFamily="monospace" fontSize="11" letterSpacing="1.5"><text x="88" y="67">PROJECTS</text><text x="550" y="63">SKILLS</text><text x="91" y="331">CERTS</text><text x="553" y="325">CONTACT</text></g>
    <g className="fallback-lid"><rect x="255" y="111" width="210" height="25" fill="#B87333" stroke="currentColor" strokeWidth="1"/><text x="360" y="128" textAnchor="middle" fill="#2C1810" fontFamily="monospace" fontSize="9" letterSpacing="2">AFRAZ.SYS</text></g>
    <g className="fallback-chip">
      <rect x="266" y="118" width="188" height="142" rx="4" fill="none" stroke="currentColor" strokeWidth="1.5"/>
      <rect x="285" y="136" width="150" height="106" rx="2" fill="rgba(193,125,58,.14)" stroke="currentColor" strokeWidth="1"/>
      <path d="M303 155h114v67H303zM322 174h76v29h-76z" fill="none" stroke="currentColor" strokeWidth=".8" strokeDasharray="3 4"/>
      {Array.from({ length: 12 }, (_, i) => <path key={`pin-${i}`} d={`M${280 + i * 14} 109v9m0 142v9`} stroke="currentColor" strokeWidth="2" />)}
      {Array.from({ length: 8 }, (_, i) => <path key={`side-${i}`} d={`M257 ${133 + i * 16}h9m188 0h9`} stroke="currentColor" strokeWidth="2" />)}
    </g>
    <circle className="fallback-core" cx="360" cy="189" r="7" fill="currentColor" />
  </svg>;
}
