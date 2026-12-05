import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "The stand",
  description: "How Practice Minute keeps a weekly target and files one gap sentence from the sittings you log.",
};

export default function StandPage() {
  return (
    <section className="section">
      <div className="narrow stack">
        <p className="kicker">The stand</p>
        <h1>A walnut stand for the minutes you actually sat.</h1>
        <div className="prose">
          <p>The name comes from the music stand, not from a training plan. You put a cream sheet on it, you play, and you write down what the sitting was. Practice Minute stores that sheet: the target for the week, then each sitting underneath it.</p>
          <p>Monday opens the week and Sunday closes it. A sitting dated Tuesday belongs to that Monday, even if you file the gap on Saturday. The job that writes the sentence is called PRACTICE_GAP. It adds the minutes in the week and compares the sum with the target on the account.</p>
          <p>If the sum is under the target, the filed line is “Short of the minutes you set by” the difference. If the sum is equal to the target, or higher, the filed line is “The minutes you set are in.” The stand does not add a third sentence for going past the target. Meeting it and passing it share one line.</p>
          <p>gapEnabled is a flag on the install. When it is on, PRACTICE_GAP writes or refreshes the line. When it is off, a due job finishes without changing the line already on the week. Clerks can run the queue. Only the registrar turns the flag.</p>
          <p>Nothing on the form asks for a tempo, a teacher comment, or a recording. If you want that kind of note, it belongs somewhere else. This stand keeps the instrument, the piece title, and the minutes.</p>
        </div>
        <div className="cluster">
          <Link className="btn" href="/worked-week">Worked week</Link>
          <Link className="btn btn-secondary" href="/pieces">How pieces are named</Link>
        </div>
      </div>
    </section>
  );
}
