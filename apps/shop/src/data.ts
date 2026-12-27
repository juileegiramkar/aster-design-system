import type { DeviceColor, PlanFeature } from "@aster/react";

export type Plan = {
  id: string;
  name: string;
  tagline: string;
  monthlyCents: number;
  highlight?: string;
  features: PlanFeature[];
};

const plan = (
  id: string,
  name: string,
  tagline: string,
  monthlyCents: number,
  [data, hotspot, video, abroad]: [string, string, string, string | false],
): Plan => ({
  id,
  name,
  tagline,
  monthlyCents,
  features: [
    { label: "Data", value: data },
    { label: "Mobile hotspot", value: hotspot },
    { label: "Video streaming", value: video },
    abroad ? { label: "Data abroad", value: abroad } : { label: "Data abroad", included: false },
  ],
});

export const plans: Plan[] = [
  plan("essentials", "Essentials", "The basics for light users", 3500, ["15 GB", "3 GB", "SD 480p", false]),
  plan("starter", "Unlimited Starter", "Unlimited data at the lowest price", 5500, [
    "Unlimited",
    "5 GB",
    "SD 480p",
    false,
  ]),
  {
    ...plan("plus", "Unlimited Plus", "More hotspot data and HD video", 7000, [
      "Unlimited",
      "30 GB",
      "HD 1080p",
      "Mexico and Canada",
    ]),
    highlight: "Most popular",
  },
  plan("premium", "Unlimited Premium", "4K video and data in 210 countries", 8500, [
    "Unlimited",
    "60 GB",
    "4K UHD",
    "210 countries",
  ]),
];

export type Phone = {
  slug: string;
  brand: string;
  name: string;
  priceCents: number;
  wasCents?: number;
  promo?: string;
  promoEnds?: boolean;
  outOfStock?: boolean;
  specs: string[];
  colors: DeviceColor[];
};

const slate = { name: "Slate", swatch: "#4a5568" };
const sand = { name: "Sand", swatch: "#e2d6c3" };
const coral = { name: "Coral", swatch: "#e8836b" };
const mint = { name: "Mint", swatch: "#a9d8c0" };
const violet = { name: "Violet", swatch: "#8f7fe0" };
const ink = { name: "Ink", swatch: "#23222e" };

export const phones: Phone[] = [
  {
    slug: "orbit-5-max",
    brand: "Halo",
    name: "Orbit 5 Max",
    priceCents: 79900,
    wasCents: 99900,
    promo: "Save $200",
    specs: ["5G", "256 GB", "6.7″"],
    colors: [violet, slate, sand],
  },
  {
    slug: "orbit-5",
    brand: "Halo",
    name: "Orbit 5",
    priceCents: 69900,
    specs: ["5G", "128 GB", "6.1″"],
    colors: [coral, slate, sand],
  },
  {
    slug: "nova-fold",
    brand: "Lumen",
    name: "Nova Fold",
    priceCents: 144900,
    wasCents: 169900,
    promo: "$250 off this week",
    promoEnds: true,
    specs: ["5G", "512 GB", "7.6″"],
    colors: [ink, sand],
  },
  {
    slug: "nova-lite",
    brand: "Lumen",
    name: "Nova Lite",
    priceCents: 32900,
    specs: ["5G", "128 GB", "6.4″"],
    colors: [mint, slate, coral, violet],
  },
  {
    slug: "comet-9",
    brand: "Pike",
    name: "Comet 9",
    priceCents: 54900,
    specs: ["5G", "256 GB", "6.3″"],
    colors: [sand, ink],
  },
  {
    slug: "comet-9-mini",
    brand: "Pike",
    name: "Comet 9 Mini",
    priceCents: 44900,
    outOfStock: true,
    specs: ["5G", "128 GB", "5.8″"],
    colors: [slate, mint],
  },
  {
    slug: "tide-2",
    brand: "Pike",
    name: "Tide 2",
    priceCents: 19900,
    wasCents: 24900,
    promo: "Save $50",
    specs: ["4G", "64 GB", "6.2″"],
    colors: [slate, coral],
  },
  {
    slug: "orbit-4",
    brand: "Halo",
    name: "Orbit 4",
    priceCents: 44900,
    wasCents: 49900,
    promo: "Save $50",
    specs: ["5G", "128 GB", "6.1″"],
    colors: [ink, violet, sand],
  },
];

export const INSTALLMENT_MONTHS = 24;
export const installment = (cents: number) => Math.ceil(cents / INSTALLMENT_MONTHS);
