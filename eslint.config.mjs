import js from "@eslint/js";
import stylistic from "@stylistic/eslint-plugin";
import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig({
  files: ["src/**/*.ts"],
  extends: [js.configs.recommended, tseslint.configs.recommended],
  plugins: { "@stylistic": stylistic },
  rules: {
    "@stylistic/arrow-parens": ["error", "always"],
    "@stylistic/comma-dangle": ["error", "always-multiline"],
    "@stylistic/eol-last": ["error", "always"],
    "@stylistic/indent": ["error", 2],
    "@stylistic/list-style": "error",
    "@stylistic/no-trailing-spaces": "error",
    "@stylistic/quotes": ["error", "double", { avoidEscape: true }],
    "@stylistic/semi": ["error", "always"],
  },
});
