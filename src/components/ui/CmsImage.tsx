import Image from "next/image";

/**
 * Backend (CMS) media through next/image, so visitors get a resized WebP at roughly the size it
 * is shown instead of the full upload (some are multi-MB PNGs). It still renders one <img> with
 * the same width/height attributes as before, so layouts and the [data-media] broken-image
 * fallback work unchanged.
 *
 * Same-site paths (/uploads/..., proxied to the backend) are optimised. Absolute URLs on other
 * hosts are passed through as they are, since the optimiser only fetches from allowed hosts.
 * Static exports have no optimiser; next.config.ts turns it off there.
 */
export function CmsImage({
  src,
  alt,
  width,
  height,
  sizes,
  preload = false,
  eager = false,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** How wide the image is shown, so the browser picks the smallest file that is sharp enough. */
  sizes?: string;
  /** For the image that is the page's largest paint (a hero): fetched early, not lazily. */
  preload?: boolean;
  /** For other images in the first screen: not lazy, but without the preload's high priority. */
  eager?: boolean;
}) {
  const local = src.startsWith("/") && !src.startsWith("//");
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      preload={preload}
      loading={eager && !preload ? "eager" : undefined}
      unoptimized={!local}
    />
  );
}
