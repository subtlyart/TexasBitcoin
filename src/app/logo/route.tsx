import { BigTexEmblem } from "@/components/big-tex-emblem";
import { ImageResponse } from "next/og";

// Stable brand logo (512×512) for schema.org Organization/publisher `logo`.
// Served at /logo with the shared Big Tex mark.
export const runtime = "nodejs";
export const contentType = "image/png";

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 30,
          background: "#0c0b09",
        }}
      >
        <BigTexEmblem variant="nav" decorative size={236} />
        <div
          style={{
            display: "flex",
            fontSize: 54,
            fontWeight: 700,
            letterSpacing: 1,
            fontFamily: "sans-serif",
          }}
        >
          <span style={{ color: "#f3eee3" }}>Texas</span>
          <span style={{ color: "#f7931a" }}>Bitcoin</span>
        </div>
      </div>
    ),
    { width: 512, height: 512 }
  );
}
