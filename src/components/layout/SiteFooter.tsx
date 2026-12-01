import { CookieSettingsButton } from "@/components/consent/CookieSettingsButton";
import { OFFICES } from "@/lib/contact-info";
import { ALL_SOLUTIONS, CHALLENGES } from "@/lib/content";
import { pageHref, withBase } from "@/lib/routes";
import { FOOTER_COMPANY, FOOTER_SOLUTION_LABELS } from "@/lib/site-nav";
import { Flag } from "@/components/ui/Flag";
import { Logo } from "./Logo";

/**
 * Site footer, the same on every page: logo and tagline, then Solutions, Start with a challenge
 * and Company. Below them a row of office addresses (the same list as /contact-us), then a one-line
 * bar with the copyright, Sitemap and Cookie settings links.
 */
export function SiteFooter() {
  return (
    <footer className="sx-foot">
      <div className="sx-foot-in">
        <div>
          <a className="sx-logo" href={withBase("/")} aria-label="MoogleLabs home">
            <Logo />
          </a>
          <p>
            From enterprise challenge to production-scale intelligence. Others build solutions. We build the capability to
            scale them.
          </p>
        </div>
        <div>
          <h2>Solutions</h2>
          <ul>
            {ALL_SOLUTIONS.map((s) => (
              <li key={s.slug}>
                <a href={pageHref(s.slug)}>{FOOTER_SOLUTION_LABELS[s.slug] ?? s.title}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Start with a challenge</h2>
          <ul>
            {CHALLENGES.map((c) => (
              <li key={c.id}>
                <a href={pageHref(c.slug)}>{c.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Company</h2>
          <ul>
            {FOOTER_COMPANY.map((l) => (
              <li key={l.slug}>
                <a href={pageHref(l.slug)}>{l.label}</a>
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
          &#169; MoogleLabs<span aria-hidden="true"> &#183; </span>
          <a href={withBase("/sitemap")}>Sitemap</a>
          <span aria-hidden="true"> &#183; </span>
          <CookieSettingsButton />
        </span>
        <span>Observability by PRISM AI</span>
      </div>
    </footer>
  );
}
