/** Prefixes a /public path with the site's base path ("/rep1" on GitHub Pages, "" locally). */
export function assetPath(path: string): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}
