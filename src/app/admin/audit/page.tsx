import { formatWhen } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export default async function AuditPage() {
  const rows = await prisma.auditLog.findMany({
    orderBy: { createdAt: "desc" },
    take: 80,
    include: { user: { select: { name: true, email: true } } },
  });
  return (
    <section className="section">
      <div className="wrap stack">
        <header className="intro">
          <p className="kicker">Audit</p>
          <h1>What the stand recorded</h1>
          <p className="lede">Sign-ins, sittings, gap filings, role changes, and settings. The newest rows are first.</p>
        </header>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr><th>When</th><th>Who</th><th>Action</th><th>Detail</th></tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id}>
                  <td>{formatWhen(row.createdAt)}</td>
                  <td>{row.user ? row.user.name : "System"}</td>
                  <td>{row.action}</td>
                  <td>{row.entityType} {row.meta}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
