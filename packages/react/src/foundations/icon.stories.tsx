import type { Meta, StoryObj } from "@storybook/react-vite";
import type { Guidance } from "../../.storybook/guidance.tsx";
import { Icon, iconNames } from "./icon.tsx";

const meta = {
  title: "Foundations/Icon",
  component: Icon,
  args: { name: "cart" },
  parameters: {
    guidance: {
      use: ["Help people recognise a label faster.", "Scale and color it with the text next to it."],
      avoid: [
        "An icon on its own, unless its button has a visually hidden name.",
        "New icons for decoration.",
      ],
      accessibility: ["Always hidden from screen readers. The text next to it carries the meaning."],
    } satisfies Guidance,
  },
} satisfies Meta<typeof Icon>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const All: Story = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 24 }}>
      {iconNames.map((name) => (
        <span key={name} style={{ display: "inline-flex", gap: 8, alignItems: "center" }}>
          <Icon name={name} /> {name}
        </span>
      ))}
    </div>
  ),
};
