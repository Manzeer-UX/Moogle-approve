/** Structured data. `json` must come from safeJsonLd() or JSON.stringify(...) with "<" escaped. */
export function JsonLd({ json }: { json: string | null | undefined }) {
  if (!json) return null;
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

/** Serialises an object for <JsonLd>. */
export const toJsonLd = (data: object) => JSON.stringify(data).replace(/</g, "\\u003c");
