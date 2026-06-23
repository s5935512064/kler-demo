import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,

  {
    // eslint-config-next sets react.version: "detect", which makes
    // eslint-plugin-react call context.getFilename() — removed in ESLint 10,
    // crashing the run. Pin the version to skip auto-detection.
    settings: { react: { version: "19.2" } },
    rules: {
      "react-hooks/incompatible-library": "off",
      "@typescript-eslint/no-unused-vars": "off",
      // Ratchet (audit DEBT-001/DEBT-008): `warn` surfaces new debt in editors
      // and CI logs without failing the gate (ESLint exits 0 on warnings).
      // Plan: burn down per-directory, then promote to "error" per-directory.
      "@typescript-eslint/no-explicit-any": "warn",
      "no-console": ["warn", { allow: ["warn", "error"] }],
      "@typescript-eslint/ban-ts-comment": "off",
    },
  },

  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "public/sw*",
    "public/swe-worker*",
    "public/sw.js",
    "scripts/**",
  ]),
]);

export default eslintConfig;
