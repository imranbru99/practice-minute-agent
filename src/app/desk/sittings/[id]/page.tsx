import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Flash } from "@/components/bits";
import { ConfirmDelete } from "@/components/forms";
import { canTouchSitting } from "@/lib/access";
import { formatDay, weekLabel } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { deleteSitting } from "@/server/sitting-actions";

export default async function SittingPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const user = await requireUser();
  const { id } = await params;
  const query = await searchParams;
  const sitting = await prisma.sitting.findUnique({
    where: { id },
    include: { owner: { select: { name: true, email: true } } },
  });
  if (!sitting) notFound();
  if (!canTouchSitting(user, sitting.ownerId)) redirect("/forbidden");
  return (
    <section className="section">
      <div className="narrow stack">
        <header className="intro">
          <p className="kicker">{sitting.instrument}</p>
          <h1>{sitting.pieceTitle}</h1>
          <p className="lede">
            {sitting.minutes} minutes on {formatDay(sitting.loggedOn)}. {weekLabel(sitting.weekStart)}.
          </p>
        </header>
        <Flash notice={query.notice} error={query.error} />
        <div className="card stack">
          <p>Player: {sitting.owner.name} · {sitting.owner.email}</p>
          <p>Logged {formatDay(sitting.createdAt.toISOString().slice(0, 10))}.</p>
        </div>
        <div className="cluster">
          <Link className="btn" href={`/desk/sittings/${sitting.id}/edit`}>Edit sitting</Link>
          <Link className="btn btn-secondary" href="/desk/sittings">All sittings</Link>
        </div>
        <ConfirmDelete
          action={deleteSitting}
          id={sitting.id}
          label="Remove sitting"
          hint="I understand this removes the sitting and asks PRACTICE_GAP to file the week again."
        />
      </div>
    </section>
  );
}
