import { ImageResponse } from "next/og";
import { siteConfig } from "./_lib/site";

export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Default social share image. Moon White canvas with Midnight Navy ink for
// accessible contrast; the purple→mint gradient appears only as an accent
// shape (punctuation, not a full-bleed wash behind low-contrast text).
export default function OgImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        padding: "80px",
        background: "#f7fafc",
        color: "#1f2146",
        fontFamily: "sans-serif",
      }}
    >
      {/* Gradient accent orb — punctuation in the corner, never behind text. */}
      <div
        style={{
          position: "absolute",
          top: -160,
          right: -140,
          width: 520,
          height: 520,
          borderRadius: "9999px",
          background: "linear-gradient(135deg, #7661FF 0%, #50E0CB 100%)",
          opacity: 0.9,
        }}
      />
      {/* Brand wordmark chip */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          alignSelf: "flex-start",
          padding: "8px 20px",
          borderRadius: "9999px",
          background: "#ece7ff",
          color: "#4c38d6",
          fontSize: 30,
          fontWeight: 700,
          letterSpacing: 4,
        }}
      >
        KLER
      </div>
      <div
        style={{
          marginTop: 28,
          fontSize: 76,
          fontWeight: 800,
          lineHeight: 1.05,
          maxWidth: 820,
          color: "#1f2146",
        }}
      >
        KLER sees the world with you.
      </div>
      <div
        style={{
          marginTop: 28,
          fontSize: 34,
          maxWidth: 760,
          color: "#3a3d63",
        }}
      >
        A trusted AI Companion for every family.
      </div>
    </div>,
    size,
  );
}
