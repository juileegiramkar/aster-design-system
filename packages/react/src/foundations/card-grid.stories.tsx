import type { Meta, StoryObj } from "@storybook/react-vite";
import type { Guidance } from "../../.storybook/guidance.tsx";
import { Phone } from "../../.storybook/phone.tsx";
import { DeviceTile, DeviceTileSkeleton } from "../catalog/device-tile.tsx";
import { PromoBadge } from "../pricing/promo-badge.tsx";
import { CardGrid } from "./card-grid.tsx";

const phones = ["Orbit 5", "Orbit 5 Max", "Nova Fold", "Nova Lite", "Comet"];

const meta = {
  title: "Foundations/CardGrid",
  component: CardGrid,
  args: {
    label: "Phones",
    cardWidth: "narrow",
    children: phones.map((name) => (
      <DeviceTile
        key={name}
        brand="Halo"
        name={name}
        href="#phone"
        image={<Phone />}
        price={{ cents: 79900 }}
      />
    )),
  },
  argTypes: { children: { control: false } },
  parameters: {
    guidance: {
      use: [
        "Lay out plan cards or device tiles.",
        "`narrow` fits two phones side by side on a phone screen, from 360px. Plans need `wide`.",
      ],
      avoid: ["Setting column counts per breakpoint. The grid fits as many cards as there is room for."],
      accessibility: [
        "It is a named list, so screen readers say how many items it has.",
        "Drops to one column at 320px without sideways scrolling (1.4.10).",
      ],
    } satisfies Guidance,
  },
} satisfies Meta<typeof CardGrid>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Phones: Story = { tags: ["mobile"] };

export const SmallestPhone: Story = {
  args: {
    children: phones
      .slice(0, 4)
      .map((name) => (
        <DeviceTile
          key={name}
          brand="Halo"
          name={name}
          href="#phone"
          image={<Phone />}
          price={{ cents: 79900 }}
          installment={{ cents: 3330, months: 24 }}
          promo={<PromoBadge>$200 off 5G bundle</PromoBadge>}
        />
      )),
  },
  decorators: [
    (Story) => (
      <div style={{ width: 328, maxWidth: "100%" }}>
        <Story />
      </div>
    ),
  ],
};

export const Loading: Story = {
  args: {
    label: "Loading phones",
    children: phones.slice(0, 3).map((name) => <DeviceTileSkeleton key={name} />),
  },
};
