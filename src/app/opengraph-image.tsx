import { ImageResponse } from "next/og";

export const alt = "Afraz Ahamed — Founder & CEO of CampusOS · App & Systems Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#3C2415", color: "#F5F0E8", fontFamily: "sans-serif" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 12, color: "#D9A15F", fontSize: 18, letterSpacing: 5 }}>AFRAZ.SYS <span style={{ color: "#A98565" }}> / PORTFOLIO 2026</span></div>
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}><div style={{ color: "#D9A15F", fontSize: 18, letterSpacing: 4 }}>FOUNDER &amp; SYSTEMS ENGINEER</div><div style={{ fontWeight: 700, fontSize: 86, letterSpacing: -5 }}>Afraz Ahamed</div><div style={{ color: "#D6C2A7", fontSize: 27 }}>Founder &amp; CEO of CampusOS · App &amp; Systems Engineer</div></div>
    <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #76583F", paddingTop: 20, color: "#BBA58D", fontSize: 17 }}><span>Engineering calm, offline-first systems</span><span>KOLKATA, INDIA</span></div>
    <div style={{ position: "absolute", right: 78, top: 155, width: 180, height: 180, border: "1px solid #8B5E34", borderRadius: 90, opacity: 0.5 }} />
  </div>, size);
}
