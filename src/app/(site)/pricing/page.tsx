import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/db";

export const metadata: Metadata = {
  title: "Rates",
  description: "Era Card rates for a learner slip, a staff desk, and an archive office. This install has no checkout.",
};

export default async function PricingPage() {
  const plans = await prisma.pricingPlan.findMany({
    where: { active: true },
    orderBy: { sortOrder: "asc" },
  });
  return (
    <div className="wrap section">
      <p className="kicker">Rates</p>
      <h1>Listed rates. No checkout.</h1>
      <p className="lede">
        These figures are for a library that wants to talk to the desk. This install does not take a card payment, open
        a cart, or start a subscription.
      </p>
      <div className="grid-3">
        {plans.map((plan) => (
          <article className="panel" key={plan.id}>
            <h2>{plan.name}</h2>
            <p className="count" style={{ fontSize: "2.4rem" }}>
              {plan.priceText}
            </p>
            <p className="muted">{plan.period}</p>
            <p>{plan.description}</p>
            <ul className="list">
              {plan.features
                .split("\n")
                .map((line) => line.trim())
                .filter(Boolean)
                .map((line) => (
                  <li key={line}>{line}</li>
                ))}
            </ul>
          </article>
        ))}
      </div>
      <p>
        <Link className="btn btn-sepia" href="/contact">
          Ask the desk
        </Link>
      </p>
    </div>
  );
}
