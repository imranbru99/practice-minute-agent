import { Flash } from "@/components/bits";
import { requireStaff } from "@/lib/session";
import { gapEnabled, standName } from "@/lib/settings";
import { saveSettings } from "@/server/system-actions";

export default async function SettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const actor = await requireStaff();
  const query = await searchParams;
  const [enabled, name] = await Promise.all([gapEnabled(), standName()]);
  return (
    <section className="section">
      <div className="narrow stack">
        <header className="intro">
          <p className="kicker">Settings</p>
          <h1>gapEnabled is {enabled ? "on" : "off"}</h1>
          <p className="lede">
            When the flag is on, PRACTICE_GAP writes the shortfall sentence or the met sentence. When it is off, the job finishes and the previous line stays.
          </p>
        </header>
        <Flash notice={query.notice} error={query.error} />
        {actor.role === "ADMIN" ? (
          <form action={saveSettings} className="form-card stack" style={{ padding: "1.1rem" }}>
            <label className="field">
              <span>Stand name</span>
              <input name="standName" defaultValue={name} maxLength={80} />
            </label>
            <label className="check">
              <input type="checkbox" name="gapEnabled" defaultChecked={enabled} />
              <span>gapEnabled — file gap lines when jobs run</span>
            </label>
            <button className="btn" type="submit">Save settings</button>
          </form>
        ) : (
          <div className="card stack">
            <p>Stand name: {name}</p>
            <p>Staff cannot change install settings.</p>
          </div>
        )}
      </div>
    </section>
  );
}
