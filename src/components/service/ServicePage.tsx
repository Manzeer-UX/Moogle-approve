import type { Metadata } from "next";
import { Talk } from "@/components/home/Talk";
import { JsonLd } from "@/components/seo/JsonLd";
import { CmsImage } from "@/components/ui/CmsImage";
import { FlowGraphic } from "@/components/ui/FlowGraphic";
import { Icon } from "@/components/ui/Icon";
import { MediaFallback } from "@/components/ui/MediaFallback";
import { routeJsonLd, routeMetadata } from "@/lib/api/server";
import { CASE_STUDIES_INTRO, type Insight } from "@/lib/case-studies";
import { CONTACT_HREF, CONTACT_PAGE, pageHref, withBase } from "@/lib/routes";
import { CaseStudies } from "./CaseStudies";
import { TabbedCards } from "./TabbedCards";
import { TechChips } from "./TechChips";
import { loadLiveData, type LiveData } from "./live-data";
import { SERVICE_PAGES, type Block, type Item, type ServicePageData } from "@/lib/service-pages";
import type { ServiceSlug } from "@/lib/service-slugs";

/** The page's own title and description, overridden by its published CMS metadata record. */
export function serviceMetadata(slug: ServiceSlug): Promise<Metadata> {
  const { title, description } = SERVICE_PAGES[slug].meta;
  return routeMetadata(slug, { title, description });
}

const num = (i: number) => String(i + 1).padStart(2, "0");

/** A paragraph that may open with a bold label: "**Our Mission:** Move organizations …". */
function Rich({ text }: { text: string }) {
  const end = text.startsWith("**") ? text.indexOf("**", 2) : -1;
  if (end < 0) return <>{text}</>;
  return (
    <>
      <b>{text.slice(2, end)}</b> {text.slice(end + 2).trim()}
    </>
  );
}

function Head({ eyebrow, title, paras }: { eyebrow?: string; title: string; paras?: string[] }) {
  if (!eyebrow && !title && !paras?.length) return null;
  return (
    <div className="svc-head">
      {/* A section with only an eyebrow still gets an h2 (hidden, same words) so its card h3s never sit straight under the h1. */}
      {eyebrow && (
        <div className="eyebrow" aria-hidden={title ? undefined : true}>
          {eyebrow}
        </div>
      )}
      {title ? <h2>{title}</h2> : eyebrow ? <h2 className="visually-hidden">{eyebrow}</h2> : null}
      {paras?.length ? (
        <div className="svc-head-p">
          {paras.map((p) => (
            <p className="lede" key={p}>
              {p}
            </p>
          ))}
        </div>
      ) : null}
    </div>
  );
}

/** The "Insights" block: the latest blog posts. */
function Insights({ items }: { items: Insight[] }) {
  return (
    <section className="band svc-sec" id="insights">
      <div className="in">
        <div className="svc-head">
          <div className="eyebrow">Blog</div>
          <h2>Insights</h2>
        </div>
        <ul className="svc-insights">
          {items.map((p) => (
            <li key={p.title}>
              <time>{p.date}</time>
              <h3>{p.slug ? <a href={pageHref(p.slug)}>{p.title}</a> : p.title}</h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** A section's own call-to-action (live label kept); opens the #talk form. */
function SectionButton({ label }: { label?: string }) {
  if (!label) return null;
  return (
    <a className="btn light svc-btn" href={CONTACT_HREF}>
      {label} &#8594;
    </a>
  );
}

function Points({ points }: { points?: string[] }) {
  if (!points?.length) return null;
  return (
    <ul className="svc-points">
      {points.map((p) => (
        <li key={p}>
          <Icon name="check" />
          {p}
        </li>
      ))}
    </ul>
  );
}

/**
 * How a block of cards is laid out. A page's card blocks take turns between a grid of cards and an
 * index of numbered rows (title beside its text, like a specification), so a page made of several
 * card blocks does not repeat one grid down its length. Compact blocks (facts, tools) stay a grid.
 */
type CardsLayout = "grid" | "rows";

function cardLayouts(blocks: Block[]): (CardsLayout | undefined)[] {
  let n = 0;
  return blocks.map((b) => (b.kind === "cards" && !b.compact ? (n++ % 2 ? "rows" : "grid") : undefined));
}

function Cards({ items, compact, layout = "grid" }: { items: Item[]; compact?: boolean; layout?: CardsLayout }) {
  return (
    <ul className={`svc-cards${layout === "rows" ? " rows" : ""}${items.length === 4 ? " c2" : ""}${compact ? " compact" : ""}`}>
      {items.map((it, i) => (
        <li key={`${i}-${it.title}`}>
          {!compact && <span className="svc-n">{num(i)}</span>}
          <h3>{it.title}</h3>
          {it.text && <p>{it.text}</p>}
          <Points points={it.points} />
        </li>
      ))}
    </ul>
  );
}

function Stars({ rating }: { rating?: number }) {
  if (!rating) return null;
  const n = Math.max(0, Math.min(5, Math.round(rating)));
  return (
    <span className="svc-stars" role="img" aria-label={`Rated ${n} out of 5`}>
      {"★".repeat(n)}
      <span aria-hidden="true">{"★".repeat(5 - n)}</span>
    </span>
  );
}

function BlockView({ block, id, live, layout }: { block: Block; id: string; live: LiveData; layout?: CardsLayout }) {
  if (block.kind === "banner") {
    return (
      <section className="band svc-banner-s" id={id}>
        <div className="in">
          <div className="svc-banner">
            <div>
              {block.eyebrow && <div className="eyebrow">{block.eyebrow}</div>}
              <h2>{block.title}</h2>
              {block.text && <p>{block.text}</p>}
            </div>
            {(block.button || block.note) && (
              <div className="svc-banner-a">
                {block.button && (
                  <a className="btn" href={CONTACT_HREF}>
                    {block.button} &#8594;
                  </a>
                )}
                {block.note && <small>{block.note}</small>}
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  const tone = block.tone && block.tone !== "light" ? ` svc-${block.tone}` : "";

  if (block.kind === "cases") {
    // Backend data only: no case studies, no section.
    if (!live.cases.length) return null;
    return (
      <section className={`band svc-sec${tone}`} id={id}>
        <div className="in">
          <Head eyebrow="Our Work" title={CASE_STUDIES_INTRO.title} paras={[CASE_STUDIES_INTRO.text]} />
          <CaseStudies items={live.cases} />
        </div>
      </section>
    );
  }

  if (block.kind === "quote") {
    return (
      <section className={`band svc-sec${tone}`} id={id}>
        <div className="in svc-quote-w">
          {(block.eyebrow || block.title) && <Head eyebrow={block.eyebrow} title={block.title ?? ""} />}
          <figure className="svc-quote">
            <blockquote>{block.text}</blockquote>
            {(block.author || block.role) && (
              <figcaption>
                {block.author && <b>{block.author}</b>}
                {block.role && <span>{block.role}</span>}
              </figcaption>
            )}
          </figure>
          <SectionButton label={block.button} />
        </div>
      </section>
    );
  }

  if (block.kind === "tabs") {
    return (
      <section className={`band svc-sec svc-tabbed${tone}`} id={id}>
        <div className="in">
          <div className={`svc-intro${block.paras?.length ? "" : " solo"}`}>
            <Head eyebrow={block.eyebrow} title={block.title} />
            {block.paras?.length ? (
              <div>
                {block.paras.map((p) => (
                  <p className="lede" key={p}>
                    <Rich text={p} />
                  </p>
                ))}
              </div>
            ) : null}
          </div>
          <TabbedCards tabs={block.tabs} />
          <SectionButton label={block.button} />
        </div>
      </section>
    );
  }

  if (block.kind === "intro") {
    return (
      <section className={`band svc-sec${tone}`} id={id}>
        <div className={`in svc-intro${block.paras?.length || block.stats ? "" : " solo"}`}>
          <Head eyebrow={block.eyebrow} title={block.title} />
          <div>
            {block.paras?.map((p) => (
              <p className="lede" key={p}>
                <Rich text={p} />
              </p>
            ))}
            {block.listLabel && <div className="svc-label">{block.listLabel}</div>}
            {block.stats && (
              <div className="svc-stats">
                {block.stats.map((s) => (
                  <div key={s.label}>
                    <b>{s.value}</b>
                    <span>{s.label}</span>
                  </div>
                ))}
              </div>
            )}
            <SectionButton label={block.button} />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={`band svc-sec${tone}`} id={id}>
      <div className="in">
        <Head eyebrow={block.eyebrow} title={block.title} paras={block.paras} />
        {block.kind === "cards" && (
          <>
            {block.label && <div className="svc-label">{block.label}</div>}
            <Cards items={block.items} compact={block.compact} layout={layout} />
            {block.footnote && <p className="lede svc-foot">{block.footnote}</p>}
          </>
        )}
        {block.kind === "facts" && (
          <ul className="svc-facts">
            {block.items.map((it) => {
              const cut = it.title.indexOf(" · ");
              return (
                <li key={it.title}>
                  {cut < 0 ? (
                    <b>{it.title}</b>
                  ) : (
                    <>
                      <b>{it.title.slice(0, cut)}</b>
                      <span className="svc-fact-sep"> · </span>
                      <small>{it.title.slice(cut + 3)}</small>
                    </>
                  )}
                  {it.text && <p>{it.text}</p>}
                </li>
              );
            })}
          </ul>
        )}
        {block.kind === "steps" && (
          <ol className="svc-steps">
            {block.items.map((it, i) => (
              <li key={`${i}-${it.title}`}>
                <span className="svc-step-n">{num(i)}</span>
                <div>
                  <h3>{it.title}</h3>
                  {it.text && <p>{it.text}</p>}
                </div>
              </li>
            ))}
          </ol>
        )}
        {block.kind === "checklist" && (
          <ul className="svc-check">
            {block.items.map((it, i) => (
              <li key={`${i}-${it.title}`}>
                <span className="svc-tick">
                  <Icon name="check" />
                </span>
                <div>
                  <h3>{it.title}</h3>
                  {it.text && <p>{it.text}</p>}
                </div>
              </li>
            ))}
          </ul>
        )}
        {block.kind === "table" && (
          // Scrolls sideways on small screens: focusable and named, so it can be scrolled by keyboard.
          <div className="svc-table-w" tabIndex={0} role="region" aria-label={`${block.title}: table`}>
            <table className="svc-table">
              <thead>
                <tr>
                  {block.columns.map((c) => (
                    <th key={c} scope="col">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((r, ri) => (
                  <tr key={ri}>
                    {r.map((cell, ci) =>
                      ci === 0 ? (
                        <th key={ci} scope="row">
                          {cell}
                        </th>
                      ) : (
                        <td key={ci}>{cell}</td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {block.kind === "quotes" && (
          <ul className="svc-quotes">
            {(block.source === "testimonials" ? (live.testimonials ?? block.items) : block.items).map((q, i) => (
              <li key={i}>
                <figure className="svc-quote">
                  <Stars rating={q.rating} />
                  <blockquote>{q.text}</blockquote>
                  {(q.author || q.role) && (
                    <figcaption>
                      {q.author && <b>{q.author}</b>}
                      {q.role && <span>{q.role}</span>}
                    </figcaption>
                  )}
                </figure>
              </li>
            ))}
          </ul>
        )}
        {block.kind === "links" && (
          <ul className="svc-links">
            {block.items.map((it) => {
              const body = (
                <>
                  {it.tag && <span className="svc-tag">{it.tag}</span>}
                  <h3>{it.title}</h3>
                  {it.text && <p>{it.text}</p>}
                  {it.meta && <small>{it.meta}</small>}
                  <TechChips tech={it.tech} />
                  {it.slug && <i aria-hidden="true">&#8594;</i>}
                </>
              );
              return <li key={it.title}>{it.slug ? <a href={pageHref(it.slug)}>{body}</a> : <div>{body}</div>}</li>;
            })}
          </ul>
        )}
        {block.kind === "chips" && (
          <ul className="svc-chips">
            {block.chips.map((c, i) => (
              <li key={`${i}-${c}`}>{c}</li>
            ))}
          </ul>
        )}
        <SectionButton label={block.button} />
      </div>
    </section>
  );
}

/**
 * A service page ported from mooglelabs.com (see lib/service-pages.ts), laid out in this site's
 * theme: hero, the page's own sections, FAQs, a closing call to action and the #talk form.
 */
export async function ServicePage({ data }: { data: ServicePageData }) {
  // Case studies render their own CMS schema (app/(services)/case-study/[slug]).
  const [live, jsonLd] = await Promise.all([
    loadLiveData(data),
    data.slug.startsWith("case-study/") ? null : routeJsonLd(data.slug),
  ]);
  const firstCards = data.blocks.findIndex((b) => b.kind === "cards");
  const cardsBlock = data.blocks[firstCards];
  const highlights = cardsBlock?.kind === "cards" ? cardsBlock.items.slice(0, 5).map((i) => i.title) : [];
  const flow = data.hero.image ? undefined : data.flow;
  const showGlance =
    !data.hero.image && !flow && data.glance !== false && highlights.length > 0 && cardsBlock?.kind === "cards";
  const layouts = cardLayouts(data.blocks);

  return (
    <>
      <JsonLd json={jsonLd} />
      <section className={`band svc-hero${showGlance || flow || data.hero.image ? "" : " svc-hero-wide"}`} id="top">
        <div className="in">
          <div>
            <nav className="crumb" aria-label="Breadcrumb">
              <a href={withBase("/")}>Home</a>
              <span>/</span>
              <a href={withBase("/sitemap")}>Sitemap</a>
              <span>/</span>
              <span>{data.group}</span>
              <span>/</span>
              <b>{data.crumb}</b>
            </nav>
            {data.hero.eyebrow && <div className="eyebrow">{data.hero.eyebrow}</div>}
            <h1>
              {data.hero.title} {data.hero.accent && <span className="grad">{data.hero.accent}</span>}
            </h1>
            {data.hero.lede && <p className="lede">{data.hero.lede}</p>}
            {data.hero.button && (
              <div className="ctas">
                <a className="btn" href={pageHref(CONTACT_PAGE)}>
                  {data.hero.button} &#8594;
                </a>
              </div>
            )}
            {data.hero.strip && (
              <p className="svc-strip">
                {data.hero.strip.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </p>
            )}
          </div>
          {data.hero.image && (
            // data-media: if the CMS file is missing, MediaFallback marks the image and the hero
            // drops the empty frame (styles/site-patterns.css).
            <div className="svc-hero-img" data-media>
              <CmsImage
                src={data.hero.image}
                alt={data.hero.imageAlt ?? ""}
                width={720}
                height={540}
                sizes="(max-width: 1080px) 100vw, 620px"
                preload
              />
            </div>
          )}
          {flow && <FlowGraphic flow={flow} />}
          {showGlance && cardsBlock?.kind === "cards" && (
            <aside className="svc-glance" aria-label={`${data.crumb} at a glance`}>
              <div className="svc-glance-h">
                <span className="svc-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span>{data.crumb}</span>
              </div>
              <div className="svc-glance-b">
                <b>{cardsBlock.title}</b>
                <ul>
                  {highlights.map((h) => (
                    <li key={h}>
                      <Icon name="check" />
                      {h}
                    </li>
                  ))}
                </ul>
                {cardsBlock.items.length > highlights.length && (
                  <a href={`#s${firstCards}`}>
                    + {cardsBlock.items.length - highlights.length} more &#8595;
                  </a>
                )}
              </div>
            </aside>
          )}
        </div>
      </section>

      {data.blocks.map((b, i) => (
        <BlockView block={b} id={`s${i}`} key={i} live={live} layout={layouts[i]} />
      ))}

      {data.faq.length > 0 && (
        <section className="band svc-sec svc-soft" id="faq">
          <div className="in svc-faq">
            <div className="svc-head">
              <div className="eyebrow">FAQ</div>
              <h2>Frequently Asked Questions</h2>
            </div>
            {/* The homepage's FAQ: each question led by a plus that turns into a cross; answers open
                independently so they can be compared (styles/site-patterns.css). */}
            <div className="svc-faq-l">
              {data.faq.map((f, i) => (
                <details open={i === 0} key={f.q}>
                  <summary>
                    <span className="faq-i" aria-hidden="true">
                      <Icon name="plus" />
                    </span>
                    <span className="faq-t">{f.q}</span>
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {data.afterFaq?.map((b, i) => (
        <BlockView block={b} id={`a${i}`} key={`a${i}`} live={live} />
      ))}

      {data.cta && <BlockView block={{ kind: "banner", ...data.cta }} id="next" live={live} />}

      {data.insights !== false && <Insights items={live.insights} />}

      {data.contact !== false && <Talk />}
      {data.hero.image && <MediaFallback />}
    </>
  );
}
