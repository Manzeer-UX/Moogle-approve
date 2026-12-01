import { createHash, timingSafeEqual } from "node:crypto";
import { revalidatePath, revalidateTag } from "next/cache";

/**
 * POST /api/revalidate: the backend calls this after content changes, so pages refresh without a
 * rebuild. Server builds only (the `.server.ts` extension keeps it out of static exports).
 *
 *   headers: x-revalidate-secret: <REVALIDATE_SECRET>
 *   body:    { "paths": ["/blog/some-post"], "tags": ["blogs", "blog:some-post"] }
 *
 * Tags are listed in lib/api/server/tags.ts.
 */

const MAX_ITEMS = 200;

/** Compares secrets in constant time (hashing first makes the lengths equal). */
function sameSecret(given: string, expected: string): boolean {
  const a = createHash("sha256").update(given).digest();
  const b = createHash("sha256").update(expected).digest();
  return timingSafeEqual(a, b);
}

const strings = (value: unknown, valid: (s: string) => boolean): string[] | null => {
  if (value === undefined) return [];
  if (!Array.isArray(value) || value.length > MAX_ITEMS) return null;
  const list = value.map((v) => (typeof v === "string" ? v.trim() : ""));
  return list.every((s) => s && valid(s)) ? [...new Set(list)] : null;
};

export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret) return Response.json({ revalidated: false, error: "Revalidation is not configured" }, { status: 503 });
  if (!sameSecret(request.headers.get("x-revalidate-secret") ?? "", secret)) {
    return Response.json({ revalidated: false, error: "Invalid secret" }, { status: 401 });
  }

  let body: { paths?: unknown; tags?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ revalidated: false, error: "Expected a JSON body" }, { status: 400 });
  }

  const paths = strings(body?.paths, (p) => p.startsWith("/") && !p.startsWith("//") && p.length <= 1024);
  const tags = strings(body?.tags, (t) => t.length <= 256);
  if (!paths || !tags) {
    return Response.json(
      { revalidated: false, error: `paths (starting with "/") and tags must be arrays of up to ${MAX_ITEMS} strings` },
      { status: 400 },
    );
  }
  if (!paths.length && !tags.length) {
    return Response.json({ revalidated: false, error: "Nothing to revalidate" }, { status: 400 });
  }

  // Expire immediately: the next request renders with fresh content.
  for (const tag of tags) revalidateTag(tag, { expire: 0 });
  for (const path of paths) revalidatePath(path.split(/[?#]/)[0]);

  return Response.json({ revalidated: true, paths, tags, now: Date.now() });
}
