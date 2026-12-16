import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { socialCardSize } from "@/lib/graphic-theme";

export const alt = "Bitcoin in Texas — Mining, Law & the State Reserve";
export const size = socialCardSize;
export const contentType = "image/jpeg";

// Keep the existing discovery URL for the source index and inherited metadata.
export default async function OgImage() {
  const file = join(process.cwd(), "public/social/home-1200x630.jpg");
  return new Response(new Uint8Array(await readFile(file)), {
    headers: { "Content-Type": contentType },
  });
}
