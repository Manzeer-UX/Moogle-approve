import { NotFoundContent } from "@/components/layout/NotFoundContent";

/**
 * Shown when a page in this group calls notFound() (a blog post or case study that doesn't
 * exist). The group's layout is still rendered around it and already provides <main> and the
 * footer, so this is the 404 content alone: one <main> and one footer on the page.
 */
export default function NotFound() {
  return <NotFoundContent />;
}
