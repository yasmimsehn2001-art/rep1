import { storeConfig } from "@/lib/store-config";

/** Prefixes a /public path with the site's base path ("/rep1" on GitHub Pages, "" locally). */
export function assetPath(path: string): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}

/**
 * Full public URL of a page or file, e.g. for WhatsApp messages and link previews.
 * Concatenated on purpose: new URL("/x", "https://host/rep1") would drop "/rep1".
 */
export function absoluteUrl(path: string): string {
  return `${storeConfig.siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Public URL of a product page (trailing slash: the static export serves folders). */
export function productUrl(slug: string): string {
  return absoluteUrl(`/produtos/${slug}/`);
}
