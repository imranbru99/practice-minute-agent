import Link from "next/link";
import { Flash, SittingTable } from "@/components/bits";
import { canManage, sittingScope } from "@/lib/access";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";

export default async function SittingsPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string; instrument?: string }>;
}) {
  const user = await requireUser();
  const query = await searchParams;
  const instrument = (query.instrument || "").trim().toLowerCase();
  const rows = await prisma.sitting.findMany({
    where: {
      ...sittingScope(user),
      ...(instrument ? { instrument } : {}),
    },
    include: { owner: { select: { name: true } } },
    orderBy: [{ loggedOn: "desc" }, { createdAt: "desc" }],
    take: 200,
  });
  return (
    <section className="section">
      <div className="wrap stack">
        <header className="intro">
          <p className="kicker">Sittings</p>
          <h1>{canManage(user.role) ? "Sittings on the stand" : "Your sittings"}</h1>
          <p className="lede">Each row is an instrument, a piece title, and whole minutes on a date.</p>
        </header>
        <Flash notice={query.notice} error={query.error} />
        <form className="cluster" method="get">
          <label className="field" style={{ minWidth: "14rem" }}>
            <span>Instrument</span>
            <input name="instrument" defaultValue={instrument} placeholder="piano" />
          </label>
          <button className="btn" type="submit">Filter</button>
          <Link className="btn btn-secondary" href="/desk/sittings/new">Log a sitting</Link>
        </form>
        <SittingTable rows={rows} showOwner={canManage(user.role)} />
      </div>
    </section>
  );
}
