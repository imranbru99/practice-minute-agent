import Link from "next/link";
import { requireUser } from "@/lib/session";
import { canManage } from "@/lib/access";

export default async function ExportPage() {
  const user = await requireUser();
  return (
    <section className="section">
      <div className="narrow stack">
        <header className="intro">
          <p className="kicker">Export</p>
          <h1>CSV of sittings and filed lines.</h1>
          <p className="lede">
            {canManage(user.role)
              ? "A clerk or registrar download includes every person on the stand."
              : "Your download includes only your sittings and your filed weeks."}
          </p>
        </header>
        <div className="card stack">
          <h2>Sittings</h2>
          <p>Date, week, instrument, piece title, minutes, and player.</p>
          <Link className="btn" href="/api/sittings/export">Download sittings.csv</Link>
        </div>
        <div className="card stack">
          <h2>Filed weeks</h2>
          <p>Monday, target, sum, sitting count, and the sentence PRACTICE_GAP wrote.</p>
          <Link className="btn" href="/api/gaps/export">Download gaps.csv</Link>
        </div>
      </div>
    </section>
  );
}
