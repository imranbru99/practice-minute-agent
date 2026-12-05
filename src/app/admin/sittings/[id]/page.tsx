import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDay, weekLabel } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export default async function AdminSittingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const sitting = await prisma.sitting.findUnique({
    where: { id },
    include: { owner: { select: { id: true, name: true, email: true, weeklyTarget: true } } },
  });
  if (!sitting) notFound();
  const gap = await prisma.weekGap.findUnique({
    where: { ownerId_weekStart: { ownerId: sitting.ownerId, weekStart: sitting.weekStart } },
  });
  return (
    <section className="section">
      <div className="narrow stack">
        <header className="intro">
          <p className="kicker">{sitting.instrument}</p>
          <h1>{sitting.pieceTitle}</h1>
          <p className="lede">{sitting.minutes} minutes · {formatDay(sitting.loggedOn)} · {weekLabel(sitting.weekStart)}</p>
        </header>
        <div className="card stack">
          <p>Player: <Link href={`/admin/users/${sitting.owner.id}`}>{sitting.owner.name}</Link> · {sitting.owner.email}</p>
          <p>Weekly target on the account: {sitting.owner.weeklyTarget}</p>
          <p>{gap ? `Filed line: ${gap.filedLine}` : "No filed line for this Monday yet."}</p>
        </div>
        <div className="cluster">
          <Link className="btn" href={`/desk/sittings/${sitting.id}/edit`}>Edit on the desk</Link>
          <Link className="btn btn-secondary" href="/admin/sittings">All sittings</Link>
        </div>
      </div>
    </section>
  );
}
