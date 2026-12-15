import { PRISM_CHIPS, PRISM_TRACE, STACK } from "@/lib/content";
import { EXTERNAL, newTab, pageHref } from "@/lib/routes";
import { DevForgeProducts } from "./DevForgeProducts";
import { PrismTrace } from "./PrismTrace";

export function Platforms() {
  return (
    <section className="band" id="platforms">
      <div className="in">
        <div className="eyebrow">End-to-End Enterprise Delivery</div>
        <h2>One unified team across the full enterprise AI lifecycle.</h2>
        <p className="lede">
          One team across the whole AI stack, backed by our own platform and product suite.
          <br />
          {STACK.join(" + ")}
        </p>

        <div className="ptop">
          <article className="platform-card platform-card--prism">
            <header>
              <span className="platform-label">Our platform</span>
              <h3>PRISM AI</h3>
            </header>
            <p>Our AI observability and governance platform. See and control every AI system in one place.</p>
            <ul className="platform-features" role="list" aria-label="PRISM AI features">
              {PRISM_CHIPS.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <div className="prism-preview">
              <PrismTrace rows={PRISM_TRACE} />
            </div>
            <footer>
              <a className="platform-link" href={pageHref("ai-security-governance", "#prism")}>
                See PRISM AI in action <span aria-hidden="true">&#8594;</span>
              </a>
            </footer>
          </article>

          <article className="platform-card">
            <header className="platform-head">
              <div>
                <span className="platform-label">Our product suite</span>
                <h3>DevForge.ai</h3>
              </div>
              <a className="platform-link" href={EXTERNAL.devforge} {...newTab}>
                devforge.ai <span aria-hidden="true">&#8599;</span>
              </a>
            </header>
            <p>Purpose-built AI products we designed and run in production, reused in client work.</p>
            <DevForgeProducts />
          </article>
        </div>
      </div>
    </section>
  );
}
