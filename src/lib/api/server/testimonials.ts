import "server-only";
import type { Testimonial } from "../types";
import { backendGet } from "./backend";
import { TAGS } from "./tags";

/** Active testimonials. */
export async function listTestimonials(limit = 12): Promise<Testimonial[]> {
  const data = await backendGet<{ testimonials: Testimonial[] }>("/api/testimonials", {
    query: { limit },
    tags: [TAGS.testimonials],
  });
  return data.testimonials ?? [];
}

/** The featured testimonial, or null when none is featured. */
export async function getFeaturedTestimonial(): Promise<Testimonial | null> {
  const data = await backendGet<{ testimonial: Testimonial | null }>("/api/testimonials", {
    query: { featured: true },
    tags: [TAGS.testimonials],
  });
  return data.testimonial ?? null;
}
