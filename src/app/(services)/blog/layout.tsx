import { MediaFallback } from "@/components/ui/MediaFallback";
import "@/styles/blog.css";
import "@/styles/forms.css";

/** Blog list and articles (from the backend). The services layout adds <main> and the footer. */
export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <MediaFallback />
    </>
  );
}
