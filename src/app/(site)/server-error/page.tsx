import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Server error",
  description: "What to do when Practice Minute cannot finish a page.",
  robots: { index: false, follow: false },
};

export default function ServerErrorPage() {
  return (
    <section className="section">
      <div className="narrow stack">
        <p className="kicker">Server error</p>
        <h1>The page stopped before it could finish.</h1>
        <p>Practice Minute keeps sittings, targets, and filed lines in the local SQLite file. A failed view does not erase them. Reload the page. If the failure stays, sign in again and open the desk.</p>
        <p>This page is the named server-error route. It is not a generic 500 address. The app does not publish a /500 page.</p>
        <div className="cluster">
          <Link className="btn" href="/">Home</Link>
          <Link className="btn btn-secondary" href="/contact">Write to the stand</Link>
        </div>
      </div>
    </section>
  );
}
