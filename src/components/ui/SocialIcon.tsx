import type { IconType } from "react-icons";
import { PiFacebookLogoFill, PiInstagramLogoFill, PiLinkedinLogoFill, PiXLogoFill, PiYoutubeLogoFill } from "react-icons/pi";
import type { SocialIcon as SocialIconName } from "@/lib/footer-sitemap";

/** Filled brand marks for the footer's social links (Phosphor set from react-icons, in currentColor). */
const ICONS: Record<SocialIconName, IconType> = {
  linkedin: PiLinkedinLogoFill,
  facebook: PiFacebookLogoFill,
  x: PiXLogoFill,
  instagram: PiInstagramLogoFill,
  youtube: PiYoutubeLogoFill,
};

export function SocialIcon({ name }: { name: SocialIconName }) {
  const Glyph = ICONS[name];
  return <Glyph className="ri" size={20} aria-hidden="true" focusable="false" />;
}
