import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// eslint-config-next 16 ships native flat configs (no FlatCompat needed).
const config = [
  { ignores: ["archive/**", ".next/**", ".open-next/**", ".wrangler/**", "node_modules/**", "next-env.d.ts", "cloudflare-env.d.ts"] },
  ...nextVitals,
  ...nextTs,
  // New in eslint-config-next 16. Our effects read browser-only state (matchMedia, URL, window) after
  // mount on purpose, to avoid hydration mismatches; kept visible as a warning, not a build error.
  { rules: { "react-hooks/set-state-in-effect": "warn" } },
];

export default config;
