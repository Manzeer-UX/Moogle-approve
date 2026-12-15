import type { CSSProperties } from "react";
import { CookieSettingsButton } from "@/components/consent/CookieSettingsButton";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { Flag } from "@/components/ui/Flag";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { listCaseStudyHighlights } from "@/lib/api/server";
import { OFFICES } from "@/lib/contact-info";
import {
  BRANDING_PARTNER,
  CONTACT_LINKS,
  PORTFOLIO_COLUMN,
  SITEMAP_COLUMNS,
  SOCIAL_LINKS,
  type FooterLink,
} from "@/lib/footer-sitemap";
import { newTab, pageHref, withBase } from "@/lib/routes";
import { Logo } from "./Logo";

/** The latest case studies for the Portfolio column; none (column hidden) if the backend is down. */
async function portfolioLinks(): Promise<FooterLink[]> {
  try {
    const items = await listCaseStudyHighlights(6);
    return items.map((c) => ({ label: c.title, href: pageHref(`case-study/${c.slug}`) }));
  } catch {
    return [];
  }
}

/**
 * Site footer, the same on every page, laid out like the mooglelabs.com footer: logo and tagline;
 * Solutions, Industries, Portfolio, Knowledge and Let's Talk (contact, newsletter, social); the office
 * addresses (shared with /contact-us); then copyright, cookie settings and the branding partner.
 * Only pages this app has built are linked (see lib/footer-sitemap).
 */
export async function SiteFooter() {
  const portfolio = await portfolioLinks();
  const columns = SITEMAP_COLUMNS.map((c) => (c.title === PORTFOLIO_COLUMN ? { ...c, links: portfolio } : c)).filter(
    (c) => c.links.length > 0,
  );

  return (
    <footer className="sx-foot">
      <div className="sx-foot-top">
        <a className="sx-logo" href={withBase("/")} aria-label="MoogleLabs home">
          <Logo />
        </a>
        <p>
          From enterprise challenge to production-scale intelligence. Others build solutions. We build the capability to
          scale them.
        </p>
      </div>

      <div className="sx-foot-in" style={{ "--footer-link-columns": columns.length } as CSSProperties}>
        {columns.map((c) => (
          <div key={c.title}>
            <h2>{c.title}</h2>
            <ul>
              {c.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="sx-foot-talk">
          <h2>Let&apos;s Talk</h2>
          <ul>
            {CONTACT_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
          <NewsletterForm compact sourceType="news" />
          <ul className="sx-social">
            {SOCIAL_LINKS.map((s) => (
              <li key={s.icon}>
                <a href={s.href} aria-label={s.label} {...newTab}>
                  <SocialIcon name={s.icon} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="sx-foot-off">
        <h2>Our offices</h2>
        <ul>
          {OFFICES.map((o) => (
            <li key={o.country}>
              <b>
                <Flag code={o.flag} className="sx-flag" />
                {o.country}
              </b>
              {o.lines.map((line) => (
                <address key={line}>{line}</address>
              ))}
            </li>
          ))}
        </ul>
      </div>

      <div className="sx-foot-b">
        <span>
          Copyright &#169; All Rights Reserved by MoogleLabs<span aria-hidden="true"> &#183; </span>
          <CookieSettingsButton />
        </span>
        <span>
          Branding Partner:{" "}
          <a href={BRANDING_PARTNER.href} {...newTab}>
            {BRANDING_PARTNER.label}
          </a>
        </span>
      </div>
    </footer>
  );
}
