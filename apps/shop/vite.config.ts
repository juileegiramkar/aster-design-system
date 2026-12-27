import { themeScript } from "@aster/react";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    react(),
    {
      name: "saved-theme",
      transformIndexHtml: () => [{ tag: "script", children: themeScript, injectTo: "head-prepend" }],
    },
  ],
});
