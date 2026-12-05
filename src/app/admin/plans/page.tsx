import { Flash } from "@/components/bits";
import { prisma } from "@/lib/prisma";
import { savePlan } from "@/server/content-actions";

export default async function PlansPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const query = await searchParams;
  const plans = await prisma.plan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <section className="section">
      <div className="wrap stack">
        <header className="intro">
          <p className="kicker">Plans</p>
          <h1>Labels on the pricing page</h1>
          <p className="lede">Editing a label does not open a checkout. Practice Minute does not take payment.</p>
        </header>
        <Flash notice={query.notice} error={query.error} />
        {plans.map((plan) => (
          <form key={plan.id} action={savePlan} className="form-card stack" style={{ padding: "1.1rem" }}>
            <input type="hidden" name="id" value={plan.id} />
            <label className="field">
              <span>Name</span>
              <input name="name" required defaultValue={plan.name} />
            </label>
            <label className="field">
              <span>Price label</span>
              <input name="priceLabel" required defaultValue={plan.priceLabel} />
            </label>
            <label className="field">
              <span>Audience</span>
              <input name="audience" required defaultValue={plan.audience} />
            </label>
            <label className="field">
              <span>Detail</span>
              <textarea name="detail" required defaultValue={plan.detail} />
            </label>
            <label className="field">
              <span>Features, one per line</span>
              <textarea name="features" defaultValue={plan.features} />
            </label>
            <label className="check">
              <input type="checkbox" name="active" defaultChecked={plan.active} />
              <span>Shown on the public pricing page</span>
            </label>
            <button className="btn" type="submit">Save plan</button>
          </form>
        ))}
      </div>
    </section>
  );
}
