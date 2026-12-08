import { ImageResponse } from "next/og";
import { artist } from "@/content/artist";

export const alt = `${artist.name}: ${artist.genre} DJ, ${artist.city}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Open Graph image generated from content/artist.ts at build time. */
export default function OpengraphImage() {
  const accent = artist.theme.accent;
  const nameSize = Math.min(300, 1700 / Math.max(artist.name.length, 3));
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0A0A0A",
          color: "#EDEDED",
          padding: 56,
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 22,
            letterSpacing: 3,
            textTransform: "uppercase",
            color: "#8F8F8F",
          }}
        >
          <span>
            {artist.city}, {artist.country}
          </span>
          <span>{artist.genre}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: nameSize,
              fontWeight: 800,
              lineHeight: 0.85,
              letterSpacing: -nameSize * 0.05,
              textTransform: "uppercase",
            }}
          >
            {artist.name}
          </div>
          <div style={{ display: "flex", alignItems: "center", height: 48, marginTop: 28, gap: 9 }}>
            {Array.from({ length: 110 }, (_, i) => {
              const x = Math.sin(i * 12.9898) * 43758.5453;
              const h = 6 + (x - Math.floor(x)) * 42 * (0.55 + 0.45 * Math.sin(i * 0.21) ** 2);
              return <div key={i} style={{ width: 1, height: h, background: i < 34 ? accent : "#3A3A3A" }} />;
            })}
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ fontSize: 34, maxWidth: 820, lineHeight: 1.15 }}>{artist.oneLiner}</div>
          <div style={{ display: "flex", background: accent, color: "#0A0A0A", padding: "12px 22px", fontSize: 22, letterSpacing: 3 }}>
            BOOKING
          </div>
        </div>
      </div>
    ),
    size,
  );
}
