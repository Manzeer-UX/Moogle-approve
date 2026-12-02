import type { FlagCode } from "@/components/ui/Flag";

/**
 * MoogleLabs contact details and offices, copied from mooglelabs.com/contact-us. Shared by the
 * /contact-us page and the site footer, so the two always match.
 */
export const CONTACT_EMAIL = "info@mooglelabs.com";
export const CONTACT_PHONE = "+1(209) 201-0654";
/** The floating WhatsApp button's chat link (same number as mooglelabs.com). */
export const WHATSAPP_URL = "https://api.whatsapp.com/send?phone=917717300312";

export const OFFICES: { country: string; flag: FlagCode; lines: string[] }[] = [
  { country: "USA", flag: "us", lines: ["5858 Horton Street, Suite 101, Emeryville, CA 94608"] },
  {
    country: "Canada",
    flag: "ca",
    lines: [
      "55 Village Centre Place Suite 307, Mississauga Ontario L4Z1V9, Canada",
      "9328 Stuart Crescent, Surrey, BC, V3V 1T6, Canada",
    ],
  },
  { country: "U.A.E", flag: "ae", lines: ["Meydan Grandstand, 6th floor, Meydan Road, Nad Al Sheba, Dubai, U.A.E"] },
  { country: "India (Development Office)", flag: "in", lines: ["I-24, 2nd Floor Sector 83, Alpha IT City, Mohali, 140306, India"] },
];
