import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", border: "2px solid #C17D3A", borderRadius: 8, background: "#3C2415", color: "#FFFDF7", fontFamily: "sans-serif", fontWeight: 700, fontSize: 14, letterSpacing: -1 }}>AA</div>, size);
}
