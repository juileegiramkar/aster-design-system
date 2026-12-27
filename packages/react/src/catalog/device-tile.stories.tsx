import type { Meta, StoryObj } from "@storybook/react-vite";
import type { Guidance } from "../../.storybook/guidance.tsx";
import { Phone } from "../../.storybook/phone.tsx";
import { PromoBadge } from "../pricing/promo-badge.tsx";
import { DeviceTile, DeviceTileSkeleton } from "./device-tile.tsx";

const meta = {
  title: "Catalog/DeviceTile",
  component: DeviceTile,
  subcomponents: { DeviceTileSkeleton },
  args: {
    brand: "Halo",
    name: "Orbit 5 Max",
    href: "#orbit-5-max",
    image: <Phone />,
    price: { cents: 79900 },
    installment: { cents: 3330, months: 24 },
    specs: ["5G", "256 GB", "6.7″"],
    colors: [
      { name: "Slate", swatch: "#3f4a5c" },
      { name: "Sand", swatch: "#e2d6c3" },
      { name: "Coral", swatch: "#e8836b" },
    ],
  },
  argTypes: { image: { control: false }, promo: { control: false }, linkAs: { control: false } },
  decorators: [
    (Story) => (
      <div style={{ width: 240, maxWidth: "100%", display: "grid" }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    guidance: {
      use: [
        "Show a phone in a listing, a search result or “similar phones”.",
        "Pick the two to four specs people filter by, and keep their order the same on every tile.",
        "Show DeviceTileSkeleton while a listing loads, one per expected phone.",
      ],
      avoid: [
        "Buttons inside the tile. The whole tile is one link.",
        "Leaving out phones that are out of stock when someone searched for them. Set `outOfStock`.",
      ],
      accessibility: [
        "One link per tile, named after the phone. Screen reader users hear “Orbit 5 Max”, not every spec.",
        "Give the image an empty `alt`: the name is right below it.",
        "Colors are read by name. Swatches have a 3:1 border, so white shows on white (1.4.11).",
      ],
    } satisfies Guidance,
  },
} satisfies Meta<typeof DeviceTile>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithPromo: Story = {
  args: {
    price: { cents: 59900, wasCents: 79900 },
    installment: { cents: 2496, months: 24 },
    promo: <PromoBadge>Save $200</PromoBadge>,
  },
};
export const OutOfStock: Story = { args: { outOfStock: true } };
export const Skeleton: Story = { render: () => <DeviceTileSkeleton /> };
