import { BigTexEmblem } from "@/components/big-tex-emblem";
import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0c0b09",
          borderRadius: 36,
          border: "2px solid #2a2722",
        }}
      >
        <BigTexEmblem variant="nav" decorative size={180} />
      </div>
    ),
    size
  );
}
