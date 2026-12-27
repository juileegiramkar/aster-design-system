import type { Decorator, Preview } from "@storybook/react-vite";
import { useEffect } from "react";
import "@fontsource-variable/geist";
import "../src/styles.css";
import "./preview.css";
import { GuidancePage } from "./guidance.tsx";

const WithTheme: Decorator = (Story, { globals }) => {
  useEffect(() => {
    document.documentElement.dataset.theme = globals.theme;
  }, [globals.theme]);
  return <Story />;
};

const preview: Preview = {
  decorators: [WithTheme],
  initialGlobals: { theme: "light" },
  globalTypes: {
    theme: {
      description: "Theme",
      toolbar: {
        icon: "mirror",
        items: [
          { value: "light", title: "Light" },
          { value: "dark", title: "Dark" },
        ],
        dynamicTitle: true,
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    // The story canvas takes its background from the theme.
    backgrounds: { disable: true },
    docs: { page: GuidancePage },
    a11y: { test: "error" },
  },
  tags: ["autodocs"],
};

export default preview;
