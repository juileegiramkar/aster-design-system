import {
  Button,
  CardGrid,
  DeviceTile,
  formatPrice,
  Price,
  PromoBadge,
  RadioGroup,
  SelectField,
} from "@aster/react";
import { useState } from "react";
import { NotFound } from "../app.tsx";
import { useCart } from "../cart.tsx";
import { INSTALLMENT_MONTHS, installment, phones, plans, type Phone } from "../data.ts";
import { PhoneArt } from "../phone-art.tsx";
import { Link } from "../router.tsx";

function Promo({ phone, emphasis }: { phone: Phone; emphasis?: "soft" }) {
  return phone.promo ? (
    <PromoBadge tone={phone.promoEnds ? "ending" : "deal"} emphasis={emphasis}>
      {phone.promo}
    </PromoBadge>
  ) : null;
}

export function PhoneGrid({ phones, headingLevel }: { phones: Phone[]; headingLevel: 2 | 3 }) {
  return (
    <CardGrid label="Phones" cardWidth="narrow">
      {phones.map((phone) => (
        <DeviceTile
          key={phone.slug}
          brand={phone.brand}
          name={phone.name}
          href={`/phones/${phone.slug}`}
          linkAs={Link}
          image={<PhoneArt color={phone.colors[0]?.swatch ?? "#4a5568"} />}
          price={{ cents: phone.priceCents, wasCents: phone.wasCents }}
          installment={{ cents: installment(phone.priceCents), months: INSTALLMENT_MONTHS }}
          specs={phone.specs}
          colors={phone.colors}
          promo={phone.promo && <Promo phone={phone} />}
          outOfStock={phone.outOfStock}
          headingLevel={headingLevel}
        />
      ))}
    </CardGrid>
  );
}

const orders: Record<string, (a: Phone, b: Phone) => number> = {
  featured: () => 0,
  low: (a, b) => a.priceCents - b.priceCents,
  high: (a, b) => b.priceCents - a.priceCents,
};

export function PhonesPage() {
  const [order, setOrder] = useState("featured");
  return (
    <div className="stack">
      <title>Phones · Aster Mobile</title>
      <div className="title-row">
        <h1>Phones</h1>
        <SelectField
          label="Sort by"
          value={order}
          onChange={(event) => setOrder(event.target.value)}
          options={[
            { value: "featured", label: "Featured" },
            { value: "low", label: "Lowest price" },
            { value: "high", label: "Highest price" },
          ]}
        />
      </div>
      <PhoneGrid phones={phones.toSorted(orders[order])} headingLevel={2} />
    </div>
  );
}

export function PhonePage({ slug }: { slug: string }) {
  const cart = useCart();
  const phone = phones.find((candidate) => candidate.slug === slug);
  const [color, setColor] = useState(phone?.colors[0]?.name ?? "");
  const [plan, setPlan] = useState("plus");
  if (!phone) return <NotFound />;

  return (
    <div className="phone">
      <title>{`${phone.name} · Aster Mobile`}</title>
      <div className="phone__media">
        <PhoneArt color={phone.colors.find((option) => option.name === color)?.swatch ?? "#4a5568"} />
      </div>
      <div className="stack">
        <div>
          <p className="muted">{phone.brand}</p>
          <h1>{phone.name}</h1>
          <p className="lead">{phone.specs.join(" · ")}</p>
        </div>
        <div className="phone__price">
          <Price
            cents={phone.priceCents}
            wasCents={phone.wasCents}
            size="lg"
            note={`or ${formatPrice(installment(phone.priceCents))}/mo for ${INSTALLMENT_MONTHS} months`}
          />
          <Promo phone={phone} emphasis="soft" />
        </div>
        <RadioGroup
          legend="Color"
          name="color"
          value={color}
          onValueChange={setColor}
          inline
          options={phone.colors.map(({ name }) => ({ value: name, label: name }))}
        />
        <RadioGroup
          legend="Plan"
          name="plan"
          value={plan}
          onValueChange={setPlan}
          options={[
            ...plans.map((option) => ({
              value: option.id,
              label: option.name,
              aside: <Price cents={option.monthlyCents} per="month" size="sm" />,
            })),
            { value: "", label: "No plan, only the phone" },
          ]}
        />
        {phone.outOfStock ? (
          <p>
            <strong>Out of stock.</strong> <Link href="/phones">See other phones</Link>
          </p>
        ) : (
          <Button onClick={() => cart.add({ phone: phone.slug, color, plan: plan || undefined })}>
            Add to cart
          </Button>
        )}
      </div>
    </div>
  );
}
