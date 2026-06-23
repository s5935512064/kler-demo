import { ImageResponse } from "next/og";
import { siteConfig } from "./_lib/site";

export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Default social share image for the whole site (brand gradient lockup).
export default function OgImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "80px",
        background: "linear-gradient(120deg, #7661FF 0%, #50E0CB 100%)",
        color: "white",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ fontSize: 40, fontWeight: 700, letterSpacing: 4 }}>
        KLER
      </div>
      <div
        style={{
          marginTop: 24,
          fontSize: 76,
          fontWeight: 800,
          lineHeight: 1.05,
          maxWidth: 900,
        }}
      >
        KLER sees the world with you.
      </div>
      <div style={{ marginTop: 28, fontSize: 34, opacity: 0.92 }}>
        A trusted AI Companion for every family.
      </div>
    </div>,
    size,
  );
}
