import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms for using the Practice Minute stand.",
};

export default function TermsPage() {
  return (
    <section className="section">
      <div className="narrow prose stack">
        <p className="kicker">Terms</p>
        <h1>Using the stand.</h1>
        <p>Practice Minute is a log for a weekly minute target and the sittings you choose to record. You are responsible for the instrument names, piece titles, and minutes you enter. The filed sentence is arithmetic against your target. It is not a judgment of the music and not a promise about progress.</p>
        <p>Player registration creates a player role only. Clerk and registrar accounts are issued from the people screen. Staff may not change roles or delete users. Attempts to do so are refused by the server.</p>
        <p>Do not upload files through this app. There is no upload control. Do not use the contact form to send secrets you would not want stored in the desk database. Messages are kept so a clerk can read them.</p>
        <p>The journal is explanatory writing about this product. Plan names are labels. They are not an offer to take payment, because this install has no checkout.</p>
        <p>The stand may be withdrawn or the local database reset by the person who hosts it. Questions about these terms go to me@imrandev.bd.</p>
      </div>
    </section>
  );
}
