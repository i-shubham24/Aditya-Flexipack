import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Aditya Flexipack, flexible packaging manufacturer near Kanpur";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const LINES = ["Laminates", "Pouches", "Films", "Inks", "Cylinders", "Polybags"];

// Read once when the module loads, so the card is rendered at build time rather than on every request.
const emblem = await readFile(join(process.cwd(), "public/media/brand/af-emblem.png"));
const emblemSrc = `data:image/png;base64,${emblem.toString("base64")}`;

/** The share card for every page that has no image of its own: crimson field, AF emblem, name and the six lines. */
export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#ce0000",
          color: "white",
          padding: "64px 72px 0",
          position: "relative",
        }}
      >
        <svg
          width="1200"
          height="630"
          viewBox="0 0 1200 630"
          style={{ position: "absolute", left: 0, top: 0 }}
        >
          <path d="M640 630 C 610 500, 560 430, 640 330 S 880 230, 920 130 S 1080 -20, 1200 30 V630 Z" fill="#dc0a05" />
        </svg>

        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          {/* Satori renders plain img tags only; next/image does not apply inside ImageResponse */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={emblemSrc} alt="" width={112} height={112} style={{ borderRadius: 24, background: "white" }} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: 4, textTransform: "uppercase", opacity: 0.85 }}>
              Quality is our identity
            </div>
            <div style={{ fontSize: 26, opacity: 0.75, marginTop: 6 }}>Kanpur, Uttar Pradesh</div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 112, fontWeight: 800, lineHeight: 0.95, letterSpacing: -3 }}>Aditya Flexipack</div>
          <div style={{ fontSize: 40, marginTop: 18, opacity: 0.92 }}>Flexible packaging for India&apos;s food brands</div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 14,
            margin: "0 -72px",
            padding: "26px 72px 30px",
            background: "#45060e",
          }}
        >
          {LINES.map((l) => (
            <div
              key={l}
              style={{
                display: "flex",
                fontSize: 26,
                fontWeight: 600,
                padding: "8px 20px",
                borderRadius: 12,
                background: "rgba(255,255,255,0.12)",
              }}
            >
              {l}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
