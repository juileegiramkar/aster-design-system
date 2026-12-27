import type { Meta, StoryObj } from "@storybook/react-vite";
import type { Guidance } from "../../.storybook/guidance.tsx";
import { ColorSwatches } from "./color-swatches.tsx";

const meta = {
  title: "Catalog/ColorSwatches",
  component: ColorSwatches,
  args: {
    colors: [
      { name: "White", swatch: "#ffffff" },
      { name: "Black", swatch: "#111114" },
      { name: "Lavender", swatch: "#c9bdf2" },
      { name: "Mint", swatch: "#bfe3d0" },
      { name: "Sand", swatch: "#e2d6c3" },
      { name: "Coral", swatch: "#e8836b" },
      { name: "Navy", swatch: "#23304d" },
    ],
  },
  parameters: {
    guidance: {
      use: ["Give a first impression of the colors a phone comes in."],
      avoid: ["Picking a color. Swatches are not interactive; use RadioGroup with the color names."],
      accessibility: [
        "Screen readers get every color name, also the ones behind the count.",
        "The outline keeps white and black visible in both themes (1.4.11).",
      ],
    } satisfies Guidance,
  },
} satisfies Meta<typeof ColorSwatches>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Collapsed: Story = {};
export const Few: Story = { args: { colors: meta.args.colors.slice(0, 3) } };
