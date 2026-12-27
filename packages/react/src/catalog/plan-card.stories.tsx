import type { Meta, StoryObj } from "@storybook/react-vite";
import type { Guidance } from "../../.storybook/guidance.tsx";
import { Button } from "../foundations/button.tsx";
import { CardGrid } from "../foundations/card-grid.tsx";
import { PromoBadge } from "../pricing/promo-badge.tsx";
import { PlanCard } from "./plan-card.tsx";

const meta = {
  title: "Catalog/PlanCard",
  component: PlanCard,
  args: {
    name: "Unlimited Plus",
    tagline: "More premium data, HD video and a streaming perk",
    price: { cents: 7000, note: "per line" },
    features: [
      { label: "Data", value: "Unlimited" },
      { label: "Mobile hotspot", value: "30 GB" },
      { label: "Video streaming", value: "HD 1080p" },
      { label: "Data abroad", value: "Mexico and Canada" },
    ],
    actions: <Button>Choose Unlimited Plus</Button>,
  },
  argTypes: { actions: { control: false }, promo: { control: false } },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 320, paddingTop: 12 }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    guidance: {
      use: [
        "Compare two to four plans next to each other, in a CardGrid.",
        "List the same features in the same order on every card, with `included: false` for what a plan lacks.",
        "Name the plan in the button: “Choose Unlimited Plus”.",
      ],
      avoid: [
        "`highlight` on more than one plan.",
        "More than eight features. Put the rest in a comparison table.",
        "Hiding what the cheaper plan leaves out.",
      ],
      accessibility: [
        "Missing features say “Not included” to screen readers. The dash alone would be silent.",
        "The highlight is a labelled badge as well as a border (1.4.1).",
        "Set `headingLevel` so the plan name follows the heading above it.",
      ],
    } satisfies Guidance,
  },
} satisfies Meta<typeof PlanCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Highlighted: Story = { args: { highlight: "Most popular" } };
export const WithPromo: Story = {
  args: {
    price: { cents: 5500, wasCents: 7000, note: "per line for 12 months" },
    promo: <PromoBadge emphasis="soft">$15/mo off</PromoBadge>,
  },
};

export const SideBySide: Story = {
  tags: ["mobile"],
  decorators: [
    (Story) => (
      <div style={{ width: "min(960px, 100vw - 48px)" }}>
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <CardGrid label="Plans">
      <PlanCard
        {...args}
        name="Essentials"
        tagline="The basics for light users"
        price={{ cents: 3500, note: "per line" }}
        features={[
          { label: "Data", value: "15 GB" },
          { label: "Mobile hotspot", value: "3 GB" },
          { label: "Video streaming", value: "SD 480p" },
          { label: "Data abroad", included: false },
        ]}
        actions={<Button variant="secondary">Choose Essentials</Button>}
      />
      <PlanCard {...args} highlight="Most popular" />
      <PlanCard
        {...args}
        name="Unlimited Premium"
        tagline="No slowdowns, 4K video and data in 210 countries"
        price={{ cents: 8500, note: "per line" }}
        features={[
          { label: "Data", value: "Unlimited" },
          { label: "Mobile hotspot", value: "60 GB" },
          { label: "Video streaming", value: "4K UHD" },
          { label: "Data abroad", value: "210 countries" },
        ]}
        actions={<Button variant="secondary">Choose Unlimited Premium</Button>}
      />
    </CardGrid>
  ),
};
