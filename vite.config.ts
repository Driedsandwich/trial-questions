import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import thirdPartyNotices from "./scripts/third-party-notices.mjs";
const notices = thirdPartyNotices();
export default defineConfig({
  plugins: [react(), notices],
  worker: { plugins: () => [notices] },
  base: "/trial-questions/",
  build: { outDir: "dist/site" },
});
