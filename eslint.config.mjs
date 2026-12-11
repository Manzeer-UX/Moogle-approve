import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const config = [
  ...nextCoreWebVitals,
  ...nextTypescript,
  // design/ holds standalone asset generators (and a vendored, minified library): not app code.
  { ignores: [".next/**", "out/**", "node_modules/**", "next-env.d.ts", "design/**"] },
];

export default config;
