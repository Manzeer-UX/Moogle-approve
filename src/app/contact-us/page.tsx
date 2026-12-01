import type { Metadata } from "next";
import { ContactForm } from "@/components/home/ContactForm";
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

/** Copy from mooglelabs.com/contact-us, laid out in this site's theme. */
const STEPS = [
  { n: "01", label: "Step 1", text: "We’ll have Discovery Call with you" },
  { n: "02", label: "Step 2", text: "We’ll share the Final Proposal" },
  { n: "03", label: "Step 3", text: "Together we discuss it" },
];

const EMAIL = CONTACT_EMAIL;
const PHONE = CONTACT_PHONE;

const Pin = () => (
  <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12zM12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />
  </svg>
);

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
                <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 6h18v12H3zM3 7l9 6 9-6" />
                </svg>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                </svg>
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
                <span className="t">
                  <Pin />
                </span>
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
