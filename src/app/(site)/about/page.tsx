import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "Practice Minute is a practice stand kept by Imran Ahmed for weekly minutes, instruments, and piece titles.",
};

export default function AboutPage() {
  return (
    <section className="section">
      <div className="narrow stack">
        <p className="kicker">About</p>
        <h1>A stand for players who count the week in minutes.</h1>
        <div className="prose">
          <p>Practice Minute was built for the moment after you close the lid or set the bow down. You already know what you played. The stand asks for three facts and a target: how many minutes you meant to sit this week, which instrument, which piece, and how many minutes that sitting was.</p>
          <p>The visual is a walnut music stand and a cream sheet ruled like manuscript paper. Dark mode keeps the same staff lines on a night walnut ground. The product is the filing rule, not the decoration. Short weeks say how far under the target you were. Weeks that reach the target say the minutes you set are in.</p>
          <p>Imran Ahmed keeps this install. Questions about the stand, a studio desk, or a school register go to the contact page or to me@imrandev.bd. The public journal explains the rule in more detail than this page.</p>
        </div>
        <div className="cluster">
          <Link className="btn" href="/contact">Contact</Link>
          <Link className="btn btn-secondary" href="/blog">Journal</Link>
        </div>
      </div>
    </section>
  );
}
