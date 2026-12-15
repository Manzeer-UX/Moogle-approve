import type { Client } from "@/lib/content";
import { withBase } from "@/lib/routes";

/** `client-logo`, plus `is-light` / `is-detail` for the strip styles (see Client in lib/content). */
const logoClass = (logo: NonNullable<Client["logo"]>) =>
  ["client-logo", logo.light && "is-light", logo.detail && "is-detail"].filter(Boolean).join(" ");

/** A client in the trust strips: its logo when there is one, otherwise its name. */
export function ClientMark({ client, hidden = false }: { client: Client; hidden?: boolean }) {
  const { name, logo } = client;
  if (!logo) return <span aria-hidden={hidden || undefined}>{name}</span>;
  return (
    // Small static logos from /public: a plain <img> keeps SVGs crisp and needs no optimiser.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={logoClass(logo)}
      src={withBase(logo.src)}
      alt={hidden ? "" : name}
      // The marquee's second copy: marked so reduced-motion styles (.marq [aria-hidden]) drop it,
      // as they do for the text names. Without it every logo showed twice when motion is reduced.
      aria-hidden={hidden || undefined}
      width={logo.width}
      height={logo.height}
      decoding="async"
      // Low priority: React would otherwise preload all twelve ahead of the page's CSS and scripts.
      fetchPriority="low"
    />
  );
}

/** The same strip as HTML, for the inner pages' static markup. */
export function clientsHtml(clients: Client[]): string {
  const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  return clients
    .map(({ name, logo }) =>
      logo
        ? `<img class="${logoClass(logo)}" src="${esc(withBase(logo.src))}" alt="${esc(name)}" width="${logo.width}" height="${logo.height}" decoding="async" fetchpriority="low">`
        : `<span>${esc(name)}</span>`,
    )
    .join("");
}
