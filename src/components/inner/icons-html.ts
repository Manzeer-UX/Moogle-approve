import "server-only";
import type { IconType } from "react-icons";
import {
  PiAppWindow,
  PiArrowsLeftRight,
  PiArrowsSplit,
  PiArrowUpRight,
  PiBell,
  PiBrain,
  PiChartBar,
  PiChartLine,
  PiChartLineUp,
  PiChartPieSlice,
  PiChatText,
  PiCheckBold,
  PiClipboardText,
  PiCloud,
  PiCloudArrowUp,
  PiCode,
  PiCoins,
  PiCompass,
  PiCpu,
  PiCube,
  PiCurrencyDollar,
  PiDatabase,
  PiDeviceMobile,
  PiEnvelopeSimple,
  PiExclamationMark,
  PiEye,
  PiFile,
  PiFileText,
  PiFlask,
  PiFlowArrow,
  PiGauge,
  PiGlobe,
  PiGraph,
  PiHexagon,
  PiImage,
  PiLightbulb,
  PiLightning,
  PiLink,
  PiListBullets,
  PiLock,
  PiMagnifyingGlass,
  PiMapTrifold,
  PiMonitor,
  PiNotePencil,
  PiPlugs,
  PiPulse,
  PiRepeat,
  PiRobot,
  PiRocketLaunch,
  PiScissors,
  PiShield,
  PiShieldCheck,
  PiShieldWarning,
  PiStackSimple,
  PiTrendUp,
  PiUser,
  PiUserList,
  PiUsers,
  PiWallet,
  PiX,
} from "react-icons/pi";
import { iconSvg } from "@/components/ui/icon-svg";

/**
 * The inner pages' ported markup (src/content/pages/*.html) draws its icons as inline 24x24 stroke
 * SVGs (`<svg class="ico" viewBox="0 0 24 24">`). The site uses react-icons only, so when a page is
 * built each known design, matched by its shapes, becomes the Phosphor glyph for what it stands
 * for on the page (regular weight; bold for the check mark), and the HTML files stay as ported.
 * The `ico` class still sizes the icon; `ri` paints it as a filled glyph (globals.css). Other SVGs
 * (diagrams, charts, the hero paths) and any design not listed here are left as they are.
 */
const DESIGNS: [shapes: string, glyph: IconType][] = [
  // marks
  ['<path d="M5 12l5 5L20 7"/>', PiCheckBold],
  ['<path d="M6 6l12 12M18 6L6 18"/>', PiX],
  ['<path d="M12 7v6"/><path d="M12 17h.01"/>', PiExclamationMark],
  // security and governance
  ['<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>', PiShield],
  ['<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>', PiShieldCheck],
  ['<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M12 8v5M12 16h.01"/>', PiShieldWarning],
  ['<path d="M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4"/>', PiLock],
  // people
  ['<path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 12 0v1M16 3.5a4 4 0 0 1 0 7.5M22 21v-1a6 6 0 0 0-4-5.6"/>', PiUsers],
  ['<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/>', PiUser],
  ['<path d="M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21v-1a8 8 0 0 1 16 0v1"/>', PiUser],
  // CRM records ("Checks records in CRM")
  ['<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 11h5M16 15h5"/>', PiUserList],
  // AI models and agents (the abstract eight-ray burst stood for "AI": reasoning, ML, GenAI)
  ['<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>', PiBrain],
  ['<path d="M12 8V4M8 4h8M5 8h14v11H5zM9 13h.01M15 13h.01M9 17h6"/>', PiRobot],
  ['<rect x="5" y="7" width="14" height="11" rx="3"/><path d="M12 3v4M9 12h.01M15 12h.01"/>', PiRobot],
  ['<path d="M7 7h10v10H7zM10 10h4v4h-4zM9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4"/>', PiCpu],
  ['<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>', PiLightning],
  // data and platforms
  ['<path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5"/>', PiStackSimple],
  ['<path d="M12 3c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3zM4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>', PiDatabase],
  ['<path d="M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>', PiDatabase],
  // "Live data pipelines"
  ['<path d="M4 6h16M4 12h16M4 18h10"/>', PiDatabase],
  ['<path d="M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10"/>', PiCube],
  ['<path d="M12 2l8 4.5v9L12 20l-8-4.5v-9zM12 11l8-4.5M12 11v9M12 11L4 6.5"/>', PiCube],
  ['<path d="M12 2l9 5v10l-9 5-9-5V7z"/>', PiHexagon],
  ['<path d="M7 18a5 5 0 1 1 .9-9.9A6 6 0 0 1 19 10a4 4 0 0 1-1 8z"/>', PiCloud],
  ['<path d="M7 18h10a4 4 0 0 0 .5-7.97A6 6 0 0 0 6.1 9.1 4.5 4.5 0 0 0 7 18z"/>', PiCloud],
  // "AWS Cloud Migration Services"
  ['<path d="M4 12h13M13 7l5 5-5 5"/><path d="M4 5v14"/>', PiCloudArrowUp],
  // "Decentralized AI": a network of nodes
  [
    '<path d="M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM5 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM19 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM5 17a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM19 17a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM6.5 6.5l3.4 3.4M17.5 6.5l-3.4 3.4M6.5 17.5l3.4-3.4M17.5 17.5l-3.4-3.4"/>',
    PiGraph,
  ],
  // integration and workflow
  ['<path d="M9 7V3M15 7V3M7 7h10v4a5 5 0 0 1-10 0zM12 16v5"/>', PiPlugs],
  ['<path d="M5 6h5v4H5zM14 14h5v4h-5zM7.5 10v4a2 2 0 0 0 2 2H14"/>', PiFlowArrow],
  ['<path d="M8 7h11l-3-3M16 17H5l3 3"/>', PiArrowsLeftRight],
  ['<path d="M3 12h5c3 0 4-5 7-5h5M8 12c3 0 4 5 7 5h5M18 5l2 2-2 2M18 15l2 2-2 2"/>', PiArrowsSplit],
  ['<path d="M17 2l3 3-3 3M4 11V9a4 4 0 0 1 4-4h12M7 22l-3-3 3-3M20 13v2a4 4 0 0 1-4 4H4"/>', PiRepeat],
  ['<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>', PiLink],
  // apps ("dApps", "Low-code workflow apps") and code
  ['<path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/>', PiAppWindow],
  ['<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>', PiCode],
  ['<path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>', PiGlobe],
  ['<path d="M7 3h10v18H7zM11 18h2"/>', PiDeviceMobile],
  ['<path d="M4 5h16v12H4zM8 21h8M12 17v4"/>', PiMonitor],
  ['<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M4 16l5-5 4 4 3-3 4 4"/>', PiImage],
  // documents, messages and records
  ['<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5"/>', PiFileText],
  ['<path d="M6 3h9l4 4v14H6zM14 3v5h5"/>', PiFile],
  ['<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>', PiListBullets],
  ['<path d="M4 5h16v11H8l-4 4z"/>', PiChatText],
  ['<path d="M4 6h16v12H4z"/><path d="M4 7l8 6 8-6"/>', PiEnvelopeSimple],
  // "Drafts the refund in ERP"
  ['<path d="M4 4h16v16H4z"/><path d="M8 9h8M8 13h8M8 17h5"/>', PiNotePencil],
  // "Audit log"
  ['<path d="M7 4h10v16H7z"/><path d="M10 8h4M10 12h4M10 16h2"/>', PiClipboardText],
  // observability and monitoring
  ['<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/>', PiEye],
  // "PRISM AI monitoring": every prompt and action traced
  ['<path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/>', PiPulse],
  // "Self-healing automation", "Progress every week"
  ['<path d="M3 12h4l3-8 4 16 3-8h4"/>', PiPulse],
  ['<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0"/>', PiBell],
  ['<path d="M12 14l4-4M4 18a9 9 0 1 1 16 0"/>', PiGauge],
  // discovery, grounding and retrieval (the first was two concentric rings)
  ['<path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/>', PiMagnifyingGlass],
  ['<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', PiMagnifyingGlass],
  // money: savings, spend, costs, tokens
  ['<path d="M12 3v18M17 7H9.5a3 3 0 0 0 0 6h5a3 3 0 0 1 0 6H6"/>', PiCurrencyDollar],
  ['<path d="M12 3v18M17 7H9.5a3 3 0 000 6h5a3 3 0 010 6H7"/>', PiCurrencyDollar],
  // "Build and run cost", "Run cost"
  ['<path d="M4 7h16v12H4zM8 7V5h8v2"/>', PiWallet],
  // "FinOps for AI", "Asset Tokenization and Token Engineering"
  ['<path d="M15 7a4 4 0 1 1-3.5 6L4 20M7 17l2 2"/>', PiCoins],
  // "Trim the tokens"
  ['<path d="M6 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM6 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM20 4L8.1 15.9M14.5 14.5L20 20M8.1 8.1L12 12"/>', PiScissors],
  // charts and growth
  ['<path d="M4 19h16M6 15l4-4 3 3 5-6M14 8h4v4"/>', PiChartLineUp],
  ['<path d="M4 19h16M6 15l4-4 3 3 5-6"/>', PiChartLine],
  ['<path d="M4 20h16"/><path d="M4 15l5-3 4 2 7-5"/>', PiChartLine],
  ['<path d="M4 17l6-6 4 4 6-7M14 8h6v6"/>', PiTrendUp],
  ['<path d="M4 19l5-6 4 3 7-9"/><path d="M15 7h5v5"/>', PiTrendUp],
  ['<path d="M5 19L19 5"/><path d="M9 5h10v10"/>', PiArrowUpRight],
  ['<path d="M5 20V10M12 20V4M19 20v-7"/>', PiChartBar],
  ['<path d="M12 3a9 9 0 1 0 9 9h-9zM15 3.5A9 9 0 0 1 20.5 9H15z"/>', PiChartPieSlice],
  // plans, ideas, delivery
  ['<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15"/>', PiMapTrifold],
  ['<path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.5 8.5l-2 5-5 2 2-5z"/>', PiCompass],
  ['<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>', PiLightbulb],
  ['<path d="M5 19c2-6 6-11 14-14-1 7-5 12-11 14zM5 19l4-4"/>', PiRocketLaunch],
  // pilots and testing
  ['<path d="M9 3h6M10 3v6L4 19a1.5 1.5 0 0 0 1.3 2h13.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/>', PiFlask],
  ['<path d="M9 3h6M10 3v6L4 19a1.5 1.5 0 0 0 1.3 2h13.4a1.5 1.5 0 0 0 1.3-2L14 9V3M7 15h10"/>', PiFlask],
];

/** The shapes inside an <svg>, with spacing evened out so a design matches however it was written. */
const shapesKey = (body: string) => body.replace(/\s+/g, " ").replace(/>\s+</g, "><").replace(/\s*\/>/g, "/>").trim();

const GLYPHS = new Map(DESIGNS.map(([shapes, glyph]) => [shapesKey(shapes), glyph]));

/** An <svg> whose class list holds `ico`: its attributes and its shapes. */
const ICON = /<svg((?:\s[^>]*?)?\sclass="(?:[^"]*\s)?ico(?:\s[^"]*)?"[^>]*)>([\s\S]*?)<\/svg>/g;

/** Attributes written the way the pages write them (name="value"); anything else is left alone. */
const PLAIN_ATTRS = /^(?:\s+[^\s=>"']+(?:="[^"]*")?)*\s*$/;
const ATTR = /\s+([^\s=>"']+)(?:="([^"]*)")?/g;

/** The original's attributes that the glyph replaces: its artwork's viewBox and fill, and those set below. */
const REPLACED = new Set(["class", "viewbox", "fill", "aria-hidden", "focusable"]);

/**
 * The page HTML with every known icon design swapped for its react-icons glyph. The glyph keeps
 * the original's class list (plus `ri`) and its other attributes, and is hidden from assistive
 * technology (it sits next to the text it illustrates) unless the original was given a name.
 */
export function reactIconsHtml(html: string): string {
  return html.replace(ICON, (svg, attrs: string, body: string) => {
    const glyph = GLYPHS.get(shapesKey(body));
    if (!glyph || !PLAIN_ATTRS.test(attrs)) return svg;
    let classes: string[] = [];
    const kept: string[] = [];
    for (const [, name, value] of attrs.matchAll(ATTR)) {
      if (name === "class") classes = (value ?? "").split(/\s+/).filter(Boolean);
      else if (!REPLACED.has(name.toLowerCase())) kept.push(value === undefined ? name : `${name}="${value}"`);
    }
    if (!classes.includes("ri")) classes.push("ri");
    const named = kept.some((a) => a.startsWith("aria-label"));
    const set = [`class="${classes.join(" ")}"`, ...kept, ...(named ? [] : ['aria-hidden="true"']), 'focusable="false"'];
    return iconSvg(glyph, set.join(" "));
  });
}
