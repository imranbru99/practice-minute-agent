import { weekLabel, formatWhen } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export default async function GapsPage() {
  const gaps = await prisma.weekGap.findMany({
    include: { owner: { select: { name: true, email: true } } },
    orderBy: [{ weekStart: "desc" }, { owner: { name: "asc" } }],
    take: 100,
  });
  return (
    <section className="section">
      <div className="wrap stack">
        <header className="intro">
          <p className="kicker">PRACTICE_GAP</p>
          <h1>Filed lines</h1>
          <p className="lede">A short week names the difference. A week at or over the target says the minutes you set are in.</p>
        </header>
        {gaps.length === 0 ? <p className="empty">No lines are filed.</p> : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr><th>Week</th><th>Player</th><th>Sum</th><th>Target</th><th>Filed line</th><th>When</th></tr>
              </thead>
              <tbody>
                {gaps.map((gap) => (
                  <tr key={gap.id}>
                    <td>{weekLabel(gap.weekStart)}</td>
                    <td>{gap.owner.name}<br /><span className="muted">{gap.owner.email}</span></td>
                    <td>{gap.totalMinutes}</td>
                    <td>{gap.targetMinutes}</td>
                    <td>{gap.filedLine}</td>
                    <td>{formatWhen(gap.filedAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
