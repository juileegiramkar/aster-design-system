import type { Meta, StoryObj } from "@storybook/react-vite";
import type { Guidance } from "../../.storybook/guidance.tsx";
import { PromoBadge } from "./promo-badge.tsx";

const meta = {
  title: "Pricing/PromoBadge",
  component: PromoBadge,
  args: { children: "Save $200" },
  parameters: {
    guidance: {
      use: [
        "Call out the single best offer on a plan or phone. Lead with the benefit: “Save $200”.",
        "`ending` only for offers with a real end date.",
        "`highlight` for things that are not a price: “Most popular”, “New”.",
      ],
      avoid: [
        "More than one badge on a card. If everything stands out, nothing does.",
        "Full terms. Link to them next to the button.",
      ],
      accessibility: [
        "Text on coral is dark: white on this coral reaches only 2.8:1 and fails contrast (1.4.3).",
        "The words carry the offer. Color and icon only repeat it.",
      ],
    } satisfies Guidance,
  },
} satisfies Meta<typeof PromoBadge>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Deal: Story = {};

export const Tones: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 12, justifyItems: "start" }}>
      {(["solid", "soft"] as const).map((emphasis) => (
        <div key={emphasis} style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          <PromoBadge emphasis={emphasis}>Save $200</PromoBadge>
          <PromoBadge emphasis={emphasis} tone="ending">
            15% off until Sunday
          </PromoBadge>
          <PromoBadge emphasis={emphasis} tone="highlight">
            Most popular
          </PromoBadge>
        </div>
      ))}
    </div>
  ),
};
