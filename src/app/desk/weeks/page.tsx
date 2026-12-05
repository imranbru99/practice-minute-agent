import { GapBanner } from "@/components/bits";
import { sittingScope } from "@/lib/access";
import { weekLabel } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";

export default async function WeeksPage() {
  const user = await requireUser();
  const gaps = await prisma.weekGap.findMany({
    where: sittingScope(user),
    include: { owner: { select: { name: true } } },
    orderBy: [{ weekStart: "desc" }, { owner: { name: "asc" } }],
    take: 80,
  });
  return (
    <section className="section">
      <div className="wrap stack">
        <header className="intro">
          <p className="kicker">Filed weeks</p>
          <h1>Lines PRACTICE_GAP has written.</h1>
          <p className="lede">Each card is the sentence stored for a Monday. The numbers beside it are the sum and the target at the time of filing.</p>
        </header>
        {gaps.length === 0 ? <p className="empty">No week has a filed line yet.</p> : null}
        <div className="grid-2">
          {gaps.map((gap) => (
            <article key={gap.id} className="stack">
              <p className="muted">{gap.owner.name} · {weekLabel(gap.weekStart)} · {gap.sittingCount} sitting{gap.sittingCount === 1 ? "" : "s"}</p>
              <GapBanner line={gap.filedLine} total={gap.totalMinutes} target={gap.targetMinutes} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
