import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Practice Minute records minutes. It does not teach, diagnose, or prescribe practice.",
};

export default function DisclaimerPage() {
  return (
    <section className="section">
      <div className="narrow prose stack">
        <p className="kicker">Disclaimer</p>
        <h1>A log of minutes, not a teacher.</h1>
        <p>Practice Minute files a sentence about a weekly minute target. It does not listen to you play, grade a piece, or tell you what to practice next. Piece titles are the names you typed. They are not a claim that a work is in the public domain or that you hold a license to perform it.</p>
        <p>The stand is not a medical device and it is not a physiotherapy note. If playing hurts, stop and speak with a clinician. The app will not add that advice to a sitting, because the sitting has no symptom field.</p>
        <p>Numbers on the worked week are an example of the filing rule: piano, Scale in C, 25; piano, River theme, 10; target 40; filed line “Short of the minutes you set by 5.” They are not a recommended practice load for any person.</p>
        <p>Demo accounts on this install share a machine database. Do not put a private studio roster into a shared copy.</p>
      </div>
    </section>
  );
}
