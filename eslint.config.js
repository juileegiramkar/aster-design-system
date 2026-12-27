import js from "@eslint/js";
import jsxA11y from "eslint-plugin-jsx-a11y";
import reactHooks from "eslint-plugin-react-hooks";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import ts from "typescript-eslint";

export default defineConfig(
  globalIgnores(["**/dist", "**/storybook-static", "playwright-report", "test-results"]),
  js.configs.recommended,
  ts.configs.recommended,
  { files: ["**/*.{js,mjs}"], languageOptions: { globals: globals.node } },
  {
    files: ["packages/react/**/*.{ts,tsx}", "apps/**/*.{ts,tsx}"],
    extends: [reactHooks.configs.flat.recommended, jsxA11y.flatConfigs.strict],
    rules: {
      // role="list" is not redundant in Safari once the bullets are styled away.
      "jsx-a11y/no-redundant-roles": ["error", { ul: ["list"] }],
      // <main> and headings take focus from scripts, never from the Tab key.
      "jsx-a11y/no-noninteractive-tabindex": "off",
    },
  },
);
