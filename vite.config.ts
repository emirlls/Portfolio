import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Served from https://emirlls.github.io/Portfolio/ on GitHub Pages.
export default defineConfig({
    base: "/Portfolio/",
    plugins: [react()]
});
