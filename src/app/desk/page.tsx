import Link from "next/link";
import { Flash, GapBanner, SittingTable } from "@/components/bits";
import { canManage } from "@/lib/access";
import { formatDay, weekLabel } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { currentWeekStart, gapLine, sumMinutes } from "@/lib/practice";
import { requireUser } from "@/lib/session";
import { gapEnabled, standName } from "@/lib/settings";

export default async function DeskPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const user = await requireUser();
  const query = await searchParams;
  const weekStart = currentWeekStart();
  const [sittings, gap, enabled, name, standGaps] = await Promise.all([
    prisma.sitting.findMany({
      where: { ownerId: user.id, weekStart },
      orderBy: [{ loggedOn: "asc" }, { createdAt: "asc" }],
    }),
    prisma.weekGap.findUnique({ where: { ownerId_weekStart: { ownerId: user.id, weekStart } } }),
    gapEnabled(),
    standName(),
    canManage(user.role)
      ? prisma.weekGap.findMany({
          where: { weekStart },
          include: { owner: { select: { name: true } } },
          orderBy: { owner: { name: "asc" } },
        })
      : Promise.resolve([]),
  ]);
  const total = sumMinutes(sittings);
  const live = sittings.length > 0 ? gapLine(total, user.weeklyTarget) : "";

  return (
    <section className="section">
      <div className="wrap stack">
        <header className="intro">
          <p className="kicker">{name}</p>
          <h1>{weekLabel(weekStart)}</h1>
          <p className="lede">
            Your target is {user.weeklyTarget} minutes. gapEnabled is {enabled ? "on" : "off"}.
            {enabled
              ? " PRACTICE_GAP writes the filed line from the sittings in this week."
              : " A due job will leave the filed line unchanged until the flag is on again."}
          </p>
        </header>
        <Flash notice={query.notice} error={query.error} />
        {gap ? <GapBanner line={gap.filedLine} total={gap.totalMinutes} target={gap.targetMinutes} /> : (
          <p className="empty">No gap line is filed for your week yet. Log a sitting and PRACTICE_GAP will write one.</p>
        )}
        {gap && live && live !== gap.filedLine ? (
          <p className="muted">The open arithmetic would read “{live}”. The filed line stays as PRACTICE_GAP last wrote it.</p>
        ) : null}
        <div className="cluster">
          <Link className="btn" href="/desk/sittings/new">Log a sitting</Link>
          <Link className="btn btn-secondary" href="/desk/target">Change target</Link>
        </div>
        <h2>Your sittings</h2>
        <SittingTable rows={sittings} />
        {canManage(user.role) ? (
          <>
            <h2>Filed lines on the stand</h2>
            {standGaps.length === 0 ? <p className="empty">No lines are filed for this Monday yet.</p> : (
              <div className="table-wrap">
                <table className="table">
                  <thead>
                    <tr><th>Player</th><th>Sum</th><th>Target</th><th>Filed line</th></tr>
                  </thead>
                  <tbody>
                    {standGaps.map((row) => (
                      <tr key={row.id}>
                        <td>{row.owner.name}</td>
                        <td>{row.totalMinutes}</td>
                        <td>{row.targetMinutes}</td>
                        <td>{row.filedLine}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            <p className="muted">Week opens {formatDay(weekStart)}.</p>
          </>
        ) : null}
      </div>
    </section>
  );
}
