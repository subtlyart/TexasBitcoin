import { BigTexEmblem } from "@/components/big-tex-emblem";
import { ImageResponse } from "next/og";

export const runtime = "nodejs";
const size = { width: 32, height: 32 };
export const dynamic = "force-static";

export function GET() {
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
          borderRadius: 6,
        }}
      >
        <BigTexEmblem variant="nav" decorative size={32} />
      </div>
    ),
    size
  );
}
