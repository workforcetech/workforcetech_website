import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#060f1f",
          backgroundImage: "radial-gradient(circle at 25% 20%, #2563eb33, transparent 60%)",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              width: 64,
              height: 64,
              borderRadius: 14,
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 700,
              color: "white",
              backgroundImage: "linear-gradient(135deg, #2563eb, #10b981)",
            }}
          >
            WT
          </div>
          <div style={{ display: "flex", fontSize: 32, fontWeight: 700, color: "white" }}>
            Workforce<span style={{ color: "#3b82f6" }}>Tech</span>
          </div>
        </div>
        <div style={{ display: "flex", marginTop: 56, fontSize: 54, fontWeight: 700, color: "white", maxWidth: 900, lineHeight: 1.15 }}>
          Building Tomorrow&apos;s Workforce with Technology &amp; Innovation
        </div>
        <div style={{ display: "flex", marginTop: 28, fontSize: 26, color: "#94a3b8", maxWidth: 780 }}>
          {siteConfig.description}
        </div>
      </div>
    ),
    { ...size }
  );
}
