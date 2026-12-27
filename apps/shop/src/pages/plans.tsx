import { Button, CardGrid, PlanCard } from "@aster/react";
import { useCart } from "../cart.tsx";
import { plans, type Plan } from "../data.ts";

export function PlanGrid({ plans, headingLevel }: { plans: Plan[]; headingLevel: 2 | 3 }) {
  const cart = useCart();
  return (
    <CardGrid label="Plans">
      {plans.map((plan) => (
        <PlanCard
          key={plan.id}
          name={plan.name}
          tagline={plan.tagline}
          price={{ cents: plan.monthlyCents, note: "per line" }}
          features={plan.features}
          highlight={plan.highlight}
          headingLevel={headingLevel}
          actions={
            <Button
              variant={plan.highlight ? "primary" : "secondary"}
              onClick={() => cart.add({ plan: plan.id })}
            >
              Choose {plan.name}
            </Button>
          }
        />
      ))}
    </CardGrid>
  );
}

export function PlansPage() {
  return (
    <div className="stack">
      <title>Plans · Aster Mobile</title>
      <div>
        <h1>Plans</h1>
        <p className="lead">Bring your own phone, or add one of ours. Change or cancel any month.</p>
      </div>
      <PlanGrid plans={plans} headingLevel={2} />
    </div>
  );
}
