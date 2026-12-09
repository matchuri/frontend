import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import noFeatureUiImports from "./scripts/eslint/no-feature-ui-imports.mjs";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["src/features/*/{domain,infrastructure}/**/*.{js,jsx,mjs,ts,tsx,mts}"],
    plugins: { matchuri: { rules: { "no-feature-ui-imports": noFeatureUiImports } } },
    rules: { "matchuri/no-feature-ui-imports": "error" },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
