import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0b0d10",
          color: "#e7e9ec",
          padding: 72,
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            fontSize: 28,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#d9a84e",
          }}
        >
          Izzy Concepts
        </div>
        <div style={{ fontSize: 76, fontWeight: 600, lineHeight: 1.1, maxWidth: 900 }}>
          Learn to trade properly. No hype, no shortcuts.
        </div>
        <div style={{ fontSize: 26, color: "#9aa3ae" }}>
          Forex · Gold · Indices — a structured trading academy
        </div>
      </div>
    ),
    size
  );
}
