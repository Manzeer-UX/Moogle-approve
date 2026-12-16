import type { Metadata } from "next";
import { PiEnvelopeSimple, PiPhone } from "react-icons/pi";
import { ContactForm } from "@/components/home/ContactForm";
import { Flag } from "@/components/ui/Flag";
import { CONTACT_EMAIL, CONTACT_PHONE, OFFICES } from "@/lib/contact-info";
import "@/styles/talk.css";
import "./contact.css";

const title = "Contact Us";
const description =
  "Have a project in mind? Get in touch with MoogleLabs: a discovery call, a final proposal, then we discuss it together.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description },
  twitter: { card: "summary", title, description },
};

/** Copy from mooglelabs.com/contact-us (grammar tidied), laid out in this site's theme. */
const STEPS = [
  { n: "01", label: "Step 1", text: "We’ll have a discovery call with you" },
  { n: "02", label: "Step 2", text: "We’ll share the final proposal" },
  { n: "03", label: "Step 3", text: "Together we discuss it" },
];

const EMAIL = CONTACT_EMAIL;
const PHONE = CONTACT_PHONE;

export default function ContactPage() {
  return (
    <>
      <section className="band ct-hero">
        <div className="in">
          <div className="eyebrow">Have A Project in Mind?</div>
          <h1>
            Get In Touch <span className="grad">With Us</span>
          </h1>
          <ol className="ct-steps">
            {STEPS.map((s) => (
              <li key={s.n}>
                <span className="ct-n">{s.n}</span>
                <small>{s.label}</small>
                <b>{s.text}</b>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band ct-form" id="talk">
        <div className="in cta">
          <div>
            <div className="eyebrow">Let&apos;s Talk</div>
            <h2>Write us a few words about your project</h2>
            <ul className="ct-reach">
              <li>
                <PiEnvelopeSimple className="ico ri" aria-hidden="true" />
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </li>
              <li>
                <PiPhone className="ico ri" aria-hidden="true" />
                <a href={`tel:${PHONE.replace(/[^+\d]/g, "")}`}>{PHONE}</a>
              </li>
            </ul>
          </div>
          <ContactForm variant="contact" />
        </div>
      </section>

      <section className="band ct-offices">
        <div className="in">
          <div className="eyebrow">Our Offices</div>
          <h2>Where to find us</h2>
          <div className="ct-grid">
            {OFFICES.map((o) => (
              <div className="ct-office" key={o.country}>
                <Flag code={o.flag} className="ct-flag" />
                <b>{o.country}</b>
                {o.lines.map((l) => (
                  <p key={l}>{l}</p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
