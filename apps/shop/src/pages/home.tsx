import { Button } from "@aster/react";
import { phones, plans } from "../data.ts";
import { PhoneArt } from "../phone-art.tsx";
import { Link } from "../router.tsx";
import { PhoneGrid } from "./phones.tsx";
import { PlanGrid } from "./plans.tsx";

export function HomePage() {
  return (
    <div className="stack stack--sections">
      <title>Aster Mobile: phones and unlimited plans</title>
      <section className="hero">
        <div>
          <h1>A new phone, and a plan that fits it</h1>
          <p className="lead">Plans from $35 a month. Pay for your phone now, or over 24 months.</p>
          <div className="hero__actions">
            <Button as={Link} href="/phones">
              Shop phones
            </Button>
            <Button as={Link} href="/plans" variant="secondary">
              Compare plans
            </Button>
          </div>
        </div>
        <div className="hero__art">
          <PhoneArt color="#8f7fe0" />
        </div>
      </section>
      <section className="stack">
        <h2>Phone deals</h2>
        <PhoneGrid phones={phones.filter((phone) => phone.promo)} headingLevel={3} />
      </section>
      <section className="stack">
        <h2>Unlimited plans</h2>
        <PlanGrid plans={plans.filter((plan) => plan.id !== "essentials")} headingLevel={3} />
      </section>
    </div>
  );
}
