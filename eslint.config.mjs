import { defineConfig, globalIgnores } from "eslint/config";
import sharedConfig from "./packages/config/eslint.base.mjs";

export default defineConfig([
  globalIgnores(["**/dist/", "**/build/", "**/coverage/", "**/.next/", "**/.turbo/", "docs/test/"]),
  ...sharedConfig,
]);
