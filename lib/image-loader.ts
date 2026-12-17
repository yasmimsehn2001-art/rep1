import { assetPath } from "@/lib/asset-path";

/**
 * next/image loader for the static GitHub Pages build: images are served as-is
 * (no optimization server), prefixed with the site's base path (/rep1 on Pages).
 */
export default function imageLoader({ src, width }: { src: string; width: number }): string {
  if (/^https?:\/\//.test(src)) return src;
  return `${assetPath(src)}?w=${width}`;
}
