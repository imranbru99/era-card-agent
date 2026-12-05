import { Flash, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { savePlan } from "@/server/content-actions";
import { requirePermission } from "@/server/session";

export default async function AdminPricingPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  const [, query] = await Promise.all([requirePermission("content.write"), searchParams]);
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div>
      <PageIntro kicker="Rates" title="Listed prices." lede="Saving a rate does not open a checkout." />
      <Flash saved={query.saved} error={query.error} />
      {plans.map((plan) => (
        <form action={savePlan} className="panel fields" key={plan.id} style={{ marginBottom: "0.8rem" }}>
          <input type="hidden" name="id" value={plan.id} />
          <label>
            Name
            <input name="name" defaultValue={plan.name} />
          </label>
          <label>
            Price
            <input name="priceText" defaultValue={plan.priceText} />
          </label>
          <label>
            Period
            <input name="period" defaultValue={plan.period} />
          </label>
          <label>
            Description
            <input name="description" defaultValue={plan.description} />
          </label>
          <label>
            Features, one per line
            <textarea name="features" defaultValue={plan.features} />
          </label>
          <label className="check">
            <input type="checkbox" name="highlighted" defaultChecked={plan.highlighted} />
            Highlighted
          </label>
          <label className="check">
            <input type="checkbox" name="active" defaultChecked={plan.active} />
            Active
          </label>
          <button className="btn btn-sepia" type="submit">
            Save {plan.name}
          </button>
        </form>
      ))}
    </div>
  );
}
