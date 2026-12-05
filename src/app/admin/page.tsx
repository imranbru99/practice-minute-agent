import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { currentWeekStart } from "@/lib/practice";
import { weekLabel } from "@/lib/format";
import { gapEnabled, standName } from "@/lib/settings";

export default async function AdminHomePage() {
  const weekStart = currentWeekStart();
  const [people, sittings, gaps, openMessages, pendingJobs, enabled, name, weekGaps] = await Promise.all([
    prisma.user.count(),
    prisma.sitting.count(),
    prisma.weekGap.count(),
    prisma.contactMessage.count({ where: { status: "open" } }),
    prisma.job.count({ where: { status: "pending" } }),
    gapEnabled(),
    standName(),
    prisma.weekGap.findMany({
      where: { weekStart },
      include: { owner: { select: { name: true, email: true } } },
      orderBy: { owner: { name: "asc" } },
    }),
  ]);
  return (
    <section className="section">
      <div className="wrap stack">
        <header className="intro">
          <p className="kicker">{name}</p>
          <h1>Stand register</h1>
          <p className="lede">
            {weekLabel(weekStart)}. gapEnabled is {enabled ? "on" : "off"}. Pending jobs: {pendingJobs}.
          </p>
        </header>
        <div className="stat-row">
          <article className="card stat"><strong>{people}</strong>People</article>
          <article className="card stat"><strong>{sittings}</strong>Sittings</article>
          <article className="card stat"><strong>{gaps}</strong>Filed weeks</article>
          <article className="card stat"><strong>{openMessages}</strong>Open messages</article>
        </div>
        <div className="cluster">
          <Link className="btn" href="/admin/jobs">Run the queue</Link>
          <Link className="btn btn-secondary" href="/admin/gaps">Filed lines</Link>
          <Link className="btn btn-secondary" href="/admin/settings">gapEnabled</Link>
        </div>
        <h2>This week’s filed lines</h2>
        {weekGaps.length === 0 ? <p className="empty">No PRACTICE_GAP line is filed for this Monday.</p> : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr><th>Player</th><th>Sum</th><th>Target</th><th>Filed line</th></tr>
              </thead>
              <tbody>
                {weekGaps.map((row) => (
                  <tr key={row.id}>
                    <td>{row.owner.name}<br /><span className="muted">{row.owner.email}</span></td>
                    <td>{row.totalMinutes}</td>
                    <td>{row.targetMinutes}</td>
                    <td>{row.filedLine}</td>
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
