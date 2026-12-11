import { PUBLIC_API_BASE, SITE_URL } from "./config";

/**
 * Media URLs from the backend, made usable on this site. Content can hold:
 *   /uploads/...                      -> served by the backend (proxied here, or PUBLIC_API_BASE)
 *   /api/uploads/...                  -> same file, normalised to /uploads/...
 *   /logo/testimonial-platforms/...   -> backend-hosted platform logos
 *   /images/...                       -> backend-hosted images that older articles reference
 *   https://...                       -> used as is
 */
const BACKEND_MEDIA = /^\/(uploads|logo\/testimonial-platforms|images)\//;

export function mediaUrl(src: string | null | undefined): string | undefined {
  const value = src?.trim();
  if (!value) return undefined;
  if (/^https?:\/\//i.test(value)) return value;
  if (value.startsWith("//")) return `https:${value}`;

  let path = value.startsWith("/") ? value : `/${value}`;
  if (path.startsWith("/api/uploads/")) path = path.slice(4);
  return BACKEND_MEDIA.test(path) ? PUBLIC_API_BASE + path : path;
}

/** An absolute media URL, for metadata (Open Graph, JSON-LD) that must not be relative. */
export function absoluteMediaUrl(src: string | null | undefined): string | undefined {
  const url = mediaUrl(src);
  if (!url) return undefined;
  return /^https?:\/\//i.test(url) ? url : SITE_URL + url;
}
