import { Flash } from "@/components/bits";
import { prisma } from "@/lib/prisma";
import { saveTarget } from "@/server/target-actions";

export default async function TargetsPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const query = await searchParams;
  const people = await prisma.user.findMany({
    orderBy: { name: "asc" },
    select: { id: true, name: true, email: true, weeklyTarget: true, role: true },
  });
  return (
    <section className="section">
      <div className="wrap stack">
        <header className="intro">
          <p className="kicker">Targets</p>
          <h1>Weekly minute targets</h1>
          <p className="lede">Saving a target files PRACTICE_GAP again for every week that person has sittings. The seeded player target is 40.</p>
        </header>
        <Flash notice={query.notice} error={query.error} />
        <div className="stack">
          {people.map((person) => (
            <form key={person.id} action={saveTarget} className="card cluster">
              <input type="hidden" name="userId" value={person.id} />
              <div style={{ flex: "1 1 16rem" }}>
                <strong>{person.name}</strong>
                <p className="muted">{person.email} · {person.role}</p>
              </div>
              <label className="field" style={{ width: "8rem" }}>
                <span>Minutes</span>
                <input name="weeklyTarget" required defaultValue={person.weeklyTarget} inputMode="numeric" />
              </label>
              <button className="btn" type="submit">Save</button>
            </form>
          ))}
        </div>
      </div>
    </section>
  );
}
