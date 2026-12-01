"use client";

import { useEffect } from "react";
import { recordBlogView } from "@/lib/api/client";

/** Counts one view of the post per browser session (the server render never counts one). */
export function BlogViewCounter({ slug }: { slug: string }) {
  useEffect(() => {
    void recordBlogView(slug);
  }, [slug]);
  return null;
}
