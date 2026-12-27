import type { Meta, StoryObj } from "@storybook/react-vite";
import type { Guidance } from "../../.storybook/guidance.tsx";
import { ThemeToggle } from "./theme-toggle.tsx";

const meta = {
  title: "Foundations/ThemeToggle",
  component: ThemeToggle,
  parameters: {
    guidance: {
      use: [
        "Put it once, in the site footer or account settings.",
        "Add `themeScript` to the document head as well, so a saved theme applies before the page shows.",
      ],
      avoid: ["A two-way switch. People who follow their device need “Auto” to get back."],
      accessibility: [
        "Three radio buttons with a group name: arrow keys move between them.",
        "Every color pair is checked for contrast in both themes (1.4.3, 1.4.11).",
      ],
    } satisfies Guidance,
  },
} satisfies Meta<typeof ThemeToggle>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
