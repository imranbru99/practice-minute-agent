import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers about the weekly target, PRACTICE_GAP, gapEnabled, roles, CSV, and what Practice Minute does not do.",
};

const QUESTIONS = [
  {
    q: "What does the filed line say when the week is short?",
    a: "Short of the minutes you set by the difference. A target of 40 and a sum of 35 file: Short of the minutes you set by 5.",
  },
  {
    q: "What does it say when the sum meets the target?",
    a: "The minutes you set are in. The same sentence is used when the sum is over the target.",
  },
  {
    q: "Which days belong to a week?",
    a: "Monday through Sunday. The date on the sitting chooses the Monday that PRACTICE_GAP files.",
  },
  {
    q: "What is gapEnabled?",
    a: "A flag on the install. When it is off, PRACTICE_GAP completes and leaves the previous filed line unchanged. The registrar turns it from settings. Clerks can see the value and cannot change it.",
  },
  {
    q: "Can a clerk change a role or delete a person?",
    a: "No. The people screen hides those controls from staff, and the server actions refuse them with “Staff cannot edit roles.” and “Staff cannot delete users.”",
  },
  {
    q: "Where is the data stored?",
    a: "SQLite, in prisma/dev.db on this install. Sessions are httpOnly cookies signed with HS256. There is no separate cache service.",
  },
  {
    q: "Does a message send email?",
    a: "No. The contact form stores the message for the desk. Clerks can add a desk note and mark it closed. Nothing is mailed.",
  },
  {
    q: "Can I export?",
    a: "Yes. The desk export page downloads sittings and filed weeks as CSV. A player receives their own rows.",
  },
  {
    q: "Does the stand give a practice prescription?",
    a: "No. It files the sentence and stops. It does not suggest what to play next, and it is not a teacher.",
  },
];

export default function FaqPage() {
  return (
    <section className="section">
      <div className="narrow stack">
        <header className="intro">
          <p className="kicker">FAQ</p>
          <h1>Questions the stand can answer.</h1>
        </header>
        {QUESTIONS.map((item) => (
          <article key={item.q} className="card">
            <h2>{item.q}</h2>
            <p>{item.a}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
