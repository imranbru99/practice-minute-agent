import Link from "next/link";
import { formatDay } from "@/lib/format";
import { MET_LINE } from "@/lib/practice";

export function Stave({ ink = false, label = "Five-line staff" }: { ink?: boolean; label?: string }) {
  return <div className={ink ? "stave ink" : "stave"} role="img" aria-label={label} />;
}

export function PageIntro({ kicker, title, lede }: { kicker: string; title: string; lede?: string }) {
  return (
    <header className="intro">
      <p className="kicker">{kicker}</p>
      <h1>{title}</h1>
      {lede ? <p className="lede">{lede}</p> : null}
    </header>
  );
}

export function Flash({ notice, error }: { notice?: string; error?: string }) {
  if (!notice && !error) return null;
  return (
    <div className={error ? "flash flash-error" : "flash"} role="status">
      {error || notice}
    </div>
  );
}

export function GapBanner({
  line,
  total,
  target,
}: {
  line: string;
  total: number;
  target: number;
}) {
  const met = line === MET_LINE;
  return (
    <blockquote className={met ? "gap-banner met" : "gap-banner short"}>
      <p className="gap-kicker">{met ? "Target met" : "Under the target"}</p>
      <p className="gap-line">{line}</p>
      <p className="gap-math">
        {total} logged · {target} set
      </p>
    </blockquote>
  );
}

export function ArticleBody({ body }: { body: string }) {
  return (
    <div className="prose">
      {body.split(/\n\n+/).map((paragraph) => (
        <p key={paragraph.slice(0, 48)}>{paragraph}</p>
      ))}
    </div>
  );
}

export type SittingRow = {
  id: string;
  loggedOn: string;
  instrument: string;
  pieceTitle: string;
  minutes: number;
  owner?: { name: string } | null;
};

export function SittingTable({
  rows,
  showOwner = false,
  hrefBase = "/desk/sittings",
}: {
  rows: SittingRow[];
  showOwner?: boolean;
  hrefBase?: string;
}) {
  if (rows.length === 0) {
    return <p className="empty">No sittings in this list. A sitting needs an instrument, a piece title, and whole minutes.</p>;
  }
  const total = rows.reduce((sum, row) => sum + row.minutes, 0);
  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th>Date</th>
            {showOwner ? <th>Player</th> : null}
            <th>Instrument</th>
            <th>Piece</th>
            <th>Minutes</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td>
                <Link href={`${hrefBase}/${row.id}`}>{formatDay(row.loggedOn)}</Link>
              </td>
              {showOwner ? <td>{row.owner?.name || "Player"}</td> : null}
              <td>{row.instrument}</td>
              <td>{row.pieceTitle}</td>
              <td>{row.minutes}</td>
            </tr>
          ))}
          <tr>
            <td colSpan={showOwner ? 4 : 3}>Sum</td>
            <td>{total}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
