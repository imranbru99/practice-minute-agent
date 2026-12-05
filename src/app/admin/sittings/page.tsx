import Link from "next/link";
import { SittingTable } from "@/components/bits";
import { prisma } from "@/lib/prisma";

export default async function AdminSittingsPage({
  searchParams,
}: {
  searchParams: Promise<{ instrument?: string }>;
}) {
  const query = await searchParams;
  const instrument = (query.instrument || "").trim().toLowerCase();
  const rows = await prisma.sitting.findMany({
    where: instrument ? { instrument } : {},
    include: { owner: { select: { name: true } } },
    orderBy: [{ loggedOn: "desc" }, { createdAt: "desc" }],
    take: 200,
  });
  return (
    <section className="section">
      <div className="wrap stack">
        <header className="intro">
          <p className="kicker">Sittings</p>
          <h1>Every sitting on the stand</h1>
          <p className="lede">Open a row for the player and the week. Editing still happens on the desk form, which clerks can use.</p>
        </header>
        <form className="cluster" method="get">
          <label className="field" style={{ minWidth: "14rem" }}>
            <span>Instrument</span>
            <input name="instrument" defaultValue={instrument} placeholder="piano" />
          </label>
          <button className="btn" type="submit">Filter</button>
          <Link className="btn btn-secondary" href="/desk/sittings/new">Log a sitting</Link>
        </form>
        <SittingTable rows={rows} showOwner hrefBase="/admin/sittings" />
      </div>
    </section>
  );
}
