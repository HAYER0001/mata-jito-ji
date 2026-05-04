import fs from "fs";
import path from "path";

const SUPPORTED = /\.(jpe?g|png|webp|gif|svg|avif)$/i;

export function readGalleryImages(): string[] {
  const dir = path.join(process.cwd(), "public", "gallery");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => SUPPORTED.test(f))
    .sort();
}
