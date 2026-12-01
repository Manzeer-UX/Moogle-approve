import { BlogExplorer } from "@/components/blog/BlogExplorer";
import { Talk } from "@/components/home/Talk";
import { JsonLd } from "@/components/seo/JsonLd";
import { listBlogCategories, listBlogs, optional, routeJsonLd, routeMetadata } from "@/lib/api/server";
import { withBase } from "@/lib/routes";

const PAGE_SIZE = 12;

const DEFAULTS = {
  title: "Technology Blogs, News, & More",
  description:
    "Educate yourself with blogs on driving profitable business transformation using AI ML, Blockchain, Metaverse, Data Science, DevOps, and Technology fields.",
};

export const generateMetadata = () => routeMetadata("blog", DEFAULTS);

export default async function BlogIndexPage() {
  const [list, categories, jsonLd] = await Promise.all([
    optional(listBlogs({ limit: PAGE_SIZE }), { blogs: [], pagination: { page: 1, limit: PAGE_SIZE, total: 0, pages: 0 } }, "blog list"),
    optional(listBlogCategories(), [], "blog categories"),
    routeJsonLd("blog"),
  ]);

  return (
    <>
      <JsonLd json={jsonLd} />
      <section className="band svc-hero blog-hero" id="top">
        <div className="in">
          <div>
            <nav className="crumb" aria-label="Breadcrumb">
              <a href={withBase("/")}>Home</a>
              <span>/</span>
              <b>Blog</b>
            </nav>
            <h1>Blog</h1>
            <p className="lede">Stay updated with our latest insights and articles</p>
          </div>
        </div>
      </section>

      <section className="band svc-sec" id="articles">
        <div className="in">
          <BlogExplorer initial={list} categories={categories} pageSize={PAGE_SIZE} />
        </div>
      </section>

      <Talk />
    </>
  );
}
