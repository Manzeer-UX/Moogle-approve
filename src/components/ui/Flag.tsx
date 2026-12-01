import type { ReactNode } from "react";

/**
 * Small country flags as inline SVG (emoji flags don't render on Windows). Each is drawn at
 * 3:2 and cropped to fit, so they line up at the same size.
 */
export type FlagCode = "us" | "ca" | "ae" | "in";

const US_STRIPES = Array.from({ length: 6 }, (_, i) => `M0 ${50 + i * 100}h1235v50H0z`).join("");

const FLAGS: Record<FlagCode, { viewBox: string; body: ReactNode }> = {
  us: {
    viewBox: "0 0 1235 650",
    body: (
      <>
        <path fill="#b22234" d="M0 0h1235v650H0z" />
        <path fill="#fff" d={US_STRIPES} />
        <path fill="#3c3b6e" d="M0 0h494v350H0z" />
      </>
    ),
  },
  ca: {
    viewBox: "0 0 9600 4800",
    body: (
      <>
        <path fill="#d52b1e" d="M0 0h9600v4800H0z" />
        <path
          fill="#fff"
          fillRule="evenodd"
          d="m2400 0h4800v4800h-4800zm2490 4430-45-863a95 95 0 0 1 111-98l859 151-116-320a65 65 0 0 1 20-73l941-762-212-99a65 65 0 0 1-34-79l186-572-542 115a65 65 0 0 1-73-38l-105-247-423 454a65 65 0 0 1-111-57l204-1052-327 189a65 65 0 0 1-91-27l-332-652-332 652a65 65 0 0 1-91 27l-327-189 204 1052a65 65 0 0 1-111 57l-423-454-105 247a65 65 0 0 1-73 38l-542-115 186 572a65 65 0 0 1-34 79l-212 99 941 762a65 65 0 0 1 20 73l-116 320 859-151a95 95 0 0 1 111 98l-45 863z"
        />
      </>
    ),
  },
  ae: {
    viewBox: "0 0 12 6",
    body: (
      <>
        <path fill="#00732f" d="M0 0h12v2H0z" />
        <path fill="#fff" d="M0 2h12v2H0z" />
        <path fill="#000" d="M0 4h12v2H0z" />
        <path fill="#ff0000" d="M0 0h3v6H0z" />
      </>
    ),
  },
  in: {
    viewBox: "0 0 30 20",
    body: (
      <>
        <path fill="#ff9933" d="M0 0h30v6.67H0z" />
        <path fill="#fff" d="M0 6.67h30v6.66H0z" />
        <path fill="#138808" d="M0 13.33h30V20H0z" />
        <circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" strokeWidth="0.6" />
        <circle cx="15" cy="10" r="0.6" fill="#000080" />
      </>
    ),
  },
};

export function Flag({ code, className }: { code: FlagCode; className?: string }) {
  const flag = FLAGS[code];
  return (
    <svg className={className} viewBox={flag.viewBox} preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      {flag.body}
    </svg>
  );
}
