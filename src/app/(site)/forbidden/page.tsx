import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Forbidden",
  description: "This part of Practice Minute is closed to the signed-in role.",
  robots: { index: false, follow: false },
};

export default function ForbiddenPage() {
  return (
    <section className="section">
      <div className="narrow stack">
        <p className="kicker">Closed</p>
        <h1>This register is not open to your role.</h1>
        <p className="lede">Players use the desk. Clerks and the registrar use admin. A player who opens an admin address lands here.</p>
        <div className="cluster">
          <Link className="btn" href="/desk">Back to the desk</Link>
          <Link className="btn btn-secondary" href="/">Home</Link>
        </div>
      </div>
    </section>
  );
}
