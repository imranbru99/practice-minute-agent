import { Flash } from "@/components/bits";
import { requireUser } from "@/lib/session";
import { saveTarget } from "@/server/target-actions";

export default async function TargetPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const user = await requireUser();
  const query = await searchParams;
  return (
    <section className="section">
      <div className="narrow stack">
        <header className="intro">
          <p className="kicker">Weekly target</p>
          <h1>{user.weeklyTarget} minutes</h1>
          <p className="lede">
            PRACTICE_GAP compares each week’s sittings with this number. Under it, the line names the shortfall. At it, or over it, the line says the minutes you set are in.
          </p>
        </header>
        <Flash notice={query.notice} error={query.error} />
        <form action={saveTarget} className="form-card stack" style={{ padding: "1.1rem" }}>
          <label className="field">
            <span>Minutes for the week</span>
            <input name="weeklyTarget" required inputMode="numeric" defaultValue={user.weeklyTarget} />
            <small>A whole number from 1 to 10080. New accounts start at 40.</small>
          </label>
          <button className="btn" type="submit">Save target</button>
        </form>
      </div>
    </section>
  );
}
