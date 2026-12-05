import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What Practice Minute stores about accounts, sittings, messages, and sessions.",
};

export default function PrivacyPage() {
  return (
    <section className="section">
      <div className="narrow prose stack">
        <p className="kicker">Privacy</p>
        <h1>What the stand stores.</h1>
        <p>Practice Minute stores the account you create: name, email, a password hash, a role, a title, and a weekly minute target. It stores sittings as instrument, piece title, minutes, and date. It stores the filed gap line for a week, journal entries, plan labels, audit rows, and contact messages.</p>
        <p>Passwords are hashed with bcrypt before they are written. The session cookie is httpOnly, signed with HS256, and lasts seven days. The cookie name is practice_minute_session. The theme choice stays in local storage in your browser and is not sent as an account field.</p>
        <p>The database is SQLite at prisma/dev.db on this install. The app does not sell the rows, does not send them to an advertising network, and does not attach a payment profile because it does not take payment. Contact messages stay on the desk.</p>
        <p>A registrar can remove an account. Removing it removes that person’s sittings and filed lines. Audit rows remain with the person link cleared. You can ask for a correction by writing to me@imrandev.bd.</p>
        <p>Public pages may be indexed. The desk, admin, and CSV routes are disallowed in robots.txt and require a signed-in session.</p>
      </div>
    </section>
  );
}
