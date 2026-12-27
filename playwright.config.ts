import { defineConfig, devices } from "@playwright/test";
import { shopUrl, storybookUrl } from "./tests/support/urls.ts";

// Everything runs against production builds: `npm run build` first.
const serve = (cwd: string, outDir: string, url: string) => ({
  command: `npx vite preview --outDir ${outDir} --port ${new URL(url).port} --strictPort`,
  cwd,
  url,
  reuseExistingServer: !process.env.CI,
});

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  snapshotPathTemplate: "{testDir}/screenshots/{arg}{ext}",
  use: {
    ...devices["Desktop Chrome"],
    trace: "retain-on-failure",
    launchOptions: {
      // Text renders the same on every Linux machine, so screenshots can be compared.
      args: ["--font-render-hinting=none", "--disable-lcd-text"],
    },
  },
  projects: [
    { name: "a11y", testDir: "tests/a11y" },
    { name: "behavior", testDir: "tests/behavior" },
    { name: "visual", testDir: "tests/visual" },
  ],
  webServer: [serve("packages/react", "storybook-static", storybookUrl), serve("apps/shop", "dist", shopUrl)],
});
