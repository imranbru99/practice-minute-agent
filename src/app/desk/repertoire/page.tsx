import { sittingScope } from "@/lib/access";
import { formatDay } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";

export default async function RepertoirePage() {
  const user = await requireUser();
  const sittings = await prisma.sitting.findMany({
    where: sittingScope(user),
    orderBy: { loggedOn: "desc" },
  });
  const grouped = new Map<string, { instrument: string; pieceTitle: string; minutes: number; count: number; lastOn: string }>();
  for (const sitting of sittings) {
    const key = `${sitting.instrument}::${sitting.pieceTitle}`;
    const current = grouped.get(key);
    if (!current) {
      grouped.set(key, {
        instrument: sitting.instrument,
        pieceTitle: sitting.pieceTitle,
        minutes: sitting.minutes,
        count: 1,
        lastOn: sitting.loggedOn,
      });
    } else {
      current.minutes += sitting.minutes;
      current.count += 1;
      if (sitting.loggedOn > current.lastOn) current.lastOn = sitting.loggedOn;
    }
  }
  const rows = [...grouped.values()].sort((a, b) => b.minutes - a.minutes || a.pieceTitle.localeCompare(b.pieceTitle));
  return (
    <section className="section">
      <div className="wrap stack">
        <header className="intro">
          <p className="kicker">Repertoire</p>
          <h1>Where the minutes went.</h1>
          <p className="lede">Sittings with the same instrument and the same piece title are one line. A different instrument keeps a separate line.</p>
        </header>
        {rows.length === 0 ? <p className="empty">Log a sitting and it will appear here beside its instrument.</p> : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr><th>Instrument</th><th>Piece</th><th>Sittings</th><th>Minutes</th><th>Latest</th></tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={`${row.instrument}-${row.pieceTitle}`}>
                    <td>{row.instrument}</td>
                    <td>{row.pieceTitle}</td>
                    <td>{row.count}</td>
                    <td>{row.minutes}</td>
                    <td>{formatDay(row.lastOn)}</td>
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
