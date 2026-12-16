import type { IconType } from "react-icons";

/**
 * react-icons glyphs as SVG markup, for HTML that is built as a string (the inner pages' ported
 * content, the contact form's HTML fields), where the component itself can't be rendered: the
 * App Router doesn't allow react-dom/server in app code. Called directly, a react-icons component
 * returns its IconBase element: `attr` holds the glyph's <svg> attributes (viewBox, fill) and the
 * children are its shapes. Those are written out here, once per glyph.
 */

/** The part of a React element that is read here. */
type Element = { type: unknown; props: Record<string, unknown> };

const isElement = (node: unknown): node is Element =>
  typeof node === "object" && node !== null && "type" in node && "props" in node && typeof node.props === "object" && node.props !== null;

const escapeAttr = (value: string) => value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** React props are camelCase (strokeWidth); SVG attributes other than viewBox are kebab-case. */
const attrName = (prop: string) => (prop === "viewBox" ? prop : prop.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`));

function attributes(props: Record<string, unknown>): string {
  let out = "";
  for (const [prop, value] of Object.entries(props)) {
    if (prop !== "children" && (typeof value === "string" || typeof value === "number")) {
      out += ` ${attrName(prop)}="${escapeAttr(String(value))}"`;
    }
  }
  return out;
}

function shapes(node: unknown): string {
  if (Array.isArray(node)) return node.map(shapes).join("");
  if (!isElement(node) || typeof node.type !== "string") return "";
  const inner = shapes(node.props.children);
  return `<${node.type}${attributes(node.props)}${inner ? `>${inner}</${node.type}>` : "/>"}`;
}

const glyphs = new Map<IconType, { attrs: string; body: string } | null>();

function glyph(Icon: IconType) {
  let parts = glyphs.get(Icon);
  if (parts === undefined) {
    const element = Icon({});
    const attr = isElement(element) ? element.props.attr : undefined;
    parts =
      isElement(element) && typeof attr === "object" && attr !== null
        ? { attrs: attributes(attr as Record<string, unknown>), body: shapes(element.props.children) }
        : null;
    glyphs.set(Icon, parts);
  }
  return parts;
}

/**
 * `Icon` as an inline <svg>: its own viewBox and fill, then `attrs`, a ready-made attribute string
 * with its values already escaped (`class="ico ri" aria-hidden="true" focusable="false"`).
 * Empty if `Icon` isn't a react-icons glyph.
 */
export function iconSvg(Icon: IconType, attrs = ""): string {
  const parts = glyph(Icon);
  return parts ? `<svg${parts.attrs}${attrs ? ` ${attrs}` : ""}>${parts.body}</svg>` : "";
}
