import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Features",
  description: "Weekly targets, sittings, PRACTICE_GAP, repertoire, CSV export, roles, and a light or dark sheet.",
};

const FEATURES = [
  {
    title: "Weekly minute target",
    body: "Each account holds one whole-number target. New players start at 40. Changing the target asks PRACTICE_GAP to file every week that already has sittings.",
  },
  {
    title: "Sittings",
    body: "Instrument, piece title, minutes, and a calendar date. Clerks can log a sitting for another person. Players see their own rows.",
  },
  {
    title: "PRACTICE_GAP",
    body: "The only job type. It writes “Short of the minutes you set by” the difference, or “The minutes you set are in.” The same queue runs from the admin button and from npm run jobs.",
  },
  {
    title: "gapEnabled",
    body: "An install flag. Off means a due job skips and leaves the filed line where it was. The registrar changes it. Clerks can read it.",
  },
  {
    title: "Repertoire",
    body: "The desk rolls sittings up by instrument and piece so you can see where the minutes went without leaving the stand.",
  },
  {
    title: "CSV",
    body: "Sittings and filed weeks export as CSV. Players receive their own rows. Clerks and the registrar receive the stand.",
  },
  {
    title: "Roles",
    body: "Registrar, clerk, and player. Staff cannot edit roles or delete users. Those refusals are enforced in the server actions.",
  },
  {
    title: "Light and dark",
    body: "Cream sheet by day, walnut night by choice. The toggle stores the preference in this browser.",
  },
  {
    title: "Journal",
    body: "Published notes on the target, the sitting, the filed line, the flag, and the roles. Drafts stay in admin until they are published.",
  },
];

export default function FeaturesPage() {
  return (
    <section className="section">
      <div className="wrap stack">
        <header className="intro">
          <p className="kicker">Features</p>
          <h1>What the stand keeps, and what it leaves out.</h1>
          <p className="lede">No checkout, no email delivery, no file upload, and no live model. The desk is the target, the sittings, and the sentence.</p>
        </header>
        <div className="grid-3">
          {FEATURES.map((feature) => (
            <article key={feature.title} className="card">
              <h2>{feature.title}</h2>
              <p>{feature.body}</p>
            </article>
          ))}
        </div>
        <Link className="btn" href="/register">Create a player account</Link>
      </div>
    </section>
  );
}
