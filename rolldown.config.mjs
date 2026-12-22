import { defineConfig } from "rolldown";

export default defineConfig({
  input: "src/index.ts",
  platform: "neutral",
  transform: { target: "es2017" },
  output: [
    { file: "dist/index.js", format: "cjs", minify: true },
    { file: "dist/index.modern.mjs", format: "esm", minify: true },
  ],
});
