import { STATIC_ROUTES } from "@/lib/site-routes";

// Built once: the list only changes with a deploy. Also works in static exports.
export const dynamic = "force-static";

/** The website's own static routes, for the backend (it owns blog and case-study slugs). */
export function GET() {
  return Response.json({ slugs: STATIC_ROUTES });
}
