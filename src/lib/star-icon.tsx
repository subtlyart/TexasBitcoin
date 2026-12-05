import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

// Rasterize the tab artwork for clients that request a PNG.
export async function starIcon(size: number) {
  const svg = await readFile(path.join(process.cwd(), "src/app/icon.svg"));
  return new ImageResponse(
    <div style={{ display: "flex", backgroundColor: "#171410" }}>
      {/* @next/og consumes the embedded image at build time. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" width={size} height={size} src={`data:image/svg+xml;base64,${svg.toString("base64")}`} />
    </div>,
    { width: size, height: size },
  );
}
