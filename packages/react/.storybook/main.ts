import type { StorybookConfig } from "@storybook/react-vite";

export default {
  framework: "@storybook/react-vite",
  stories: ["../docs/*.mdx", "../src/**/*.stories.tsx"],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y"],
  storySorts: [
    {
      order: [
        "Guides",
        ["Getting started", "Design tokens", "Accessibility", "Contributing"],
        "Pricing",
        "Catalog",
        "Cart",
        "Checkout",
        "Forms",
        "Foundations",
      ],
    },
  ],
  core: { disableTelemetry: true },
} satisfies StorybookConfig;
