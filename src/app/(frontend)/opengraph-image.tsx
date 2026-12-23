import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const alt = "Dharsan ‘Shade’ — Creative Strategy × Product Design × Technology";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{
        width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between",
        padding: "76px 86px", background: "radial-gradient(ellipse at 80% 40%, #30293c 0%, #111116 38%, #09090d 72%)", color: "#f4f0e8",
        fontFamily: "Georgia, serif",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, color: "#ebd49a", fontSize: 25, letterSpacing: 5, textTransform: "uppercase" }}>
          <span style={{ width: 10, height: 10, borderRadius: 20, background: "#ebd49a" }} /> SHADE STUDIOS
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 86, letterSpacing: -5, lineHeight: 1 }}>DHARSAN.</div>
          <div style={{ color: "#ebd49a", fontFamily: "Arial, sans-serif", fontSize: 22, letterSpacing: 2 }}>{siteConfig.title.toUpperCase()}</div>
          <div style={{ maxWidth: 740, color: "#c8c3bc", fontSize: 27, lineHeight: 1.4 }}>{siteConfig.description}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", color: "#aaa7a2", fontFamily: "Arial, sans-serif", fontSize: 18 }}>
          <span>THE ARTIST · THE VENTURE</span><span>SHADESTUDIOS.ME</span>
        </div>
        <div style={{ position: "absolute", right: 85, top: 125, width: 260, height: 260, border: "1px solid #ebd49a66", borderRadius: 300, transform: "rotate(-35deg) scaleY(.55)" }} />
        <div style={{ position: "absolute", right: 178, top: 246, width: 130, height: 130, borderRadius: 100, background: "radial-gradient(circle at 32% 28%, #fff0c4, #bd8e40 62%, #805718)" }} />
      </div>
    ),
    { ...size },
  );
}
