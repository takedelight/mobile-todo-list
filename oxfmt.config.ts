import { defineConfig } from "oxfmt";

export default defineConfig({
  printWidth: 100,
  tabWidth: 2,
  useTabs: false,
  semi: true,
  singleQuote: false,
  jsxSingleQuote: false,
  quoteProps: "as-needed",
  trailingComma: "all",
  bracketSpacing: true,
  bracketSameLine: false,
  arrowParens: "always",
  endOfLine: "lf",
  sortImports: {
    groups: ["builtin", "external", "internal", ["parent", "sibling", "index"]],
    newlinesBetween: true,
  },
  ignorePatterns: [
    "dist/**",
    "build/**",
    ".expo/**",
    ".turbo/**",
    "node_modules/**",
    "drizzle/**",
    "*.lock",
    "bun.lock",
  ],
});
