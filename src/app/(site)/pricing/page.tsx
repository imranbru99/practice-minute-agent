import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Plan names for the practice stand. Practice Minute does not take payment on this install.",
};

export default async function PricingPage() {
  const plans = await prisma.plan.findMany({
    where: { active: true },
    orderBy: { sortOrder: "asc" },
  });
  return (
    <section className="section">
      <div className="wrap stack">
        <header className="intro">
          <p className="kicker">Pricing</p>
          <h1>Names for the desk. No checkout.</h1>
          <p className="lede">These labels describe who the stand is for. This install does not charge a card, open a basket, or send an invoice.</p>
        </header>
        <div className="grid-3">
          {plans.map((plan) => (
            <article key={plan.id} className="card stack">
              <p className="kicker">{plan.audience}</p>
              <h2>{plan.name}</h2>
              <p className="display" style={{ fontSize: "1.6rem" }}>{plan.priceLabel}</p>
              <p>{plan.detail}</p>
              <ul className="list">
                {plan.features.split("\n").filter(Boolean).map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <Link className="btn btn-secondary" href={`/contact?topic=${encodeURIComponent(plan.name)}`}>Ask about {plan.name}</Link>
            </article>
          ))}
        </div>
        {plans.length === 0 ? <p className="empty">No active plans are published.</p> : null}
      </div>
    </section>
  );
}
