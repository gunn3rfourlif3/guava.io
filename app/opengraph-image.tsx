import { ImageResponse } from "next/og";

export const alt = "Guavaa.io — Retro-modern-futuristic hardware";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#0b0c0e", color: "white" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 72, height: 72, borderRadius: 36, background: "#ff5c8a", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 28, height: 28, borderRadius: 14, background: "#c8f560" }} />
          </div>
          <div style={{ fontSize: 56, fontWeight: 700, display: "flex" }}>guavaa<span style={{ color: "#ff5c8a" }}>.io</span></div>
        </div>
        <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1.05, marginTop: 48, display: "flex", flexDirection: "column" }}>
          <span>Tomorrow’s hardware,</span>
          <span style={{ color: "#ff5c8a" }}>yesterday’s soul.</span>
        </div>
      </div>
    ),
    size,
  );
}
