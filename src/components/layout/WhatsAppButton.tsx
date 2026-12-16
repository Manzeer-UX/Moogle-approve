import { WHATSAPP_URL } from "@/lib/contact-info";
import { newTab } from "@/lib/routes";
import { PiWhatsappLogo } from "react-icons/pi";

/** Floating "chat on WhatsApp" button, pinned bottom-right on every page (as on mooglelabs.com). */
export function WhatsAppButton() {
  return (
    <a className="wa-float" href={WHATSAPP_URL} aria-label="Chat with us on WhatsApp" {...newTab}>
      <PiWhatsappLogo className="ri" size={30} aria-hidden="true" focusable="false" />
    </a>
  );
}
