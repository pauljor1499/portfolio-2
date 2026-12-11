import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import seo from "./seo.js";

// The public address, used for search and sharing tags. VITE_SITE_URL overrides it.
const SITE_URL = "https://pauljor.pages.dev";

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
    plugins: [react(), seo(loadEnv(mode, process.cwd(), "VITE_").VITE_SITE_URL || SITE_URL)],
    server: {
        open: true,
    },
}));
