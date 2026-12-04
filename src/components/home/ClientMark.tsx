import type { Client } from "@/lib/content";
import { withBase } from "@/lib/routes";

/** A client in the trust strips: its logo when there is one, otherwise its name. */
export function ClientMark({ client, hidden = false }: { client: Client; hidden?: boolean }) {
  const { name, logo } = client;
  if (!logo) return <span aria-hidden={hidden || undefined}>{name}</span>;
  return (
    // Small static logos from /public: a plain <img> keeps SVGs crisp and needs no optimiser.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={logo.light ? "client-logo is-light" : "client-logo"}
      src={withBase(logo.src)}
      alt={hidden ? "" : name}
      width={logo.width}
      height={logo.height}
      decoding="async"
    />
  );
}

/** The same strip as HTML, for the inner pages' static markup. */
export function clientsHtml(clients: Client[]): string {
  const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  return clients
    .map(({ name, logo }) =>
      logo
        ? `<img class="${logo.light ? "client-logo is-light" : "client-logo"}" src="${esc(withBase(logo.src))}" alt="${esc(name)}" width="${logo.width}" height="${logo.height}" decoding="async">`
        : `<span>${esc(name)}</span>`,
    )
    .join("");
}
