"use client";

import { useRef } from "react";
import { CmsImage } from "@/components/ui/CmsImage";

/** One client review for the /testimonial page (mapped from the backend's testimonials). */
export interface TestimonialItem {
  id: string;
  name: string;
  /** The client's designation, e.g. "CEO". */
  title?: string;
  company?: string;
  /** The project the review is for, when the backend has one. */
  heading?: string;
  paras: string[];
  rating?: number;
  /** Platform badge (Upwork, Clutch): URL and name. */
  logo?: string;
  platform?: string;
}

function Stars({ rating }: { rating: number }) {
  const n = Math.max(0, Math.min(5, Math.round(rating)));
  return (
    <span className="tm-stars" role="img" aria-label={`Rated ${n} out of 5`}>
      {"★".repeat(n)}
      <span aria-hidden="true">{"★".repeat(5 - n)}</span>
    </span>
  );
}

function Platform({ t }: { t: TestimonialItem }) {
  if (!t.logo) return null;
  return (
    <span className="tm-platform">
      <small>Verified on</small>
      <CmsImage src={t.logo} alt={t.platform ?? "Review platform"} width={80} height={20} sizes="80px" />
    </span>
  );
}

/**
 * A testimonial card: platform badge, the review cut to a few lines, rating and name. "Read in
 * full" opens the whole review with the client's name, title and company in a modal dialog.
 */
export function TestimonialCard({ t, featured = false }: { t: TestimonialItem; featured?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = `tm-${t.id}`;

  return (
    <figure className={featured ? "tm-card tm-featured" : "tm-card"}>
      <Platform t={t} />
      <blockquote>{t.paras.join(" ")}</blockquote>
      <figcaption>
        {t.rating ? (
          <span className="tm-score">
            {Math.round(t.rating)}/5 <Stars rating={t.rating} />
          </span>
        ) : null}
        <b>{t.name}</b>
      </figcaption>
      <button type="button" className="tm-more" onClick={() => dialog.current?.showModal()}>
        Read in full<span className="visually-hidden"> review from {t.name}</span>
      </button>

      <dialog
        ref={dialog}
        className="tm-dialog"
        aria-labelledby={titleId}
        // A click on the backdrop lands on the <dialog> itself: close it.
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      >
        <div className="tm-dialog-in">
          <button type="button" className="tm-close" aria-label="Close" onClick={() => dialog.current?.close()}>
            &#215;
          </button>
          <div className="tm-review">
            <div className="tm-review-top">
              {t.rating ? (
                <span className="tm-score">
                  <Stars rating={t.rating} /> {t.rating.toFixed(1)} <small>/ 5</small>
                </span>
              ) : null}
              <Platform t={t} />
            </div>
            {t.heading && <h3 id={titleId}>{t.heading}</h3>}
            {t.paras.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <dl className="tm-who">
            <div>
              <dt>Name:</dt>
              <dd id={t.heading ? undefined : titleId}>{t.name}</dd>
            </div>
            {t.title && (
              <div>
                <dt>Title:</dt>
                <dd>{t.title}</dd>
              </div>
            )}
            {t.company && (
              <div>
                <dt className="visually-hidden">Company:</dt>
                <dd>{t.company}</dd>
              </div>
            )}
          </dl>
        </div>
      </dialog>
    </figure>
  );
}
