import type { Metadata } from "next";
import Link from "next/link";
import { GapBanner } from "@/components/bits";

export const metadata: Metadata = {
  title: "Worked week",
  description: "Piano, Scale in C, 25 and piano, River theme, 10 sum to 35 against a target of 40.",
};

export default function WorkedWeekPage() {
  return (
    <section className="section">
      <div className="narrow stack">
        <p className="kicker">Worked week</p>
        <h1>Forty set, thirty-five sat, five short.</h1>
        <p className="lede">This is the week installed with the player account. The arithmetic is the product rule, written out in the open.</p>
        <GapBanner line="Short of the minutes you set by 5." total={35} target={40} />
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr><th>Instrument</th><th>Piece</th><th>Minutes</th></tr>
            </thead>
            <tbody>
              <tr><td>piano</td><td>Scale in C</td><td>25</td></tr>
              <tr><td>piano</td><td>River theme</td><td>10</td></tr>
              <tr><td colSpan={2}>Week sum</td><td>35</td></tr>
              <tr><td colSpan={2}>Weekly target</td><td>40</td></tr>
            </tbody>
          </table>
        </div>
        <div className="prose">
          <p>35 is under 40, so PRACTICE_GAP files: Short of the minutes you set by 5. The 5 is the target minus the sum. The sentence does not add the word minutes after the number. The number is the whole shortfall.</p>
          <p>If those same sittings were logged against a target of 35, or of 30, the filed line would change to: The minutes you set are in. A sum that matches the target and a sum that passes it use that same sentence. The stand does not scold a longer week and it does not invent a bonus line.</p>
          <p>A week with no sittings has no filed line. The comparison runs when at least one sitting is in the week. Removing the last sitting clears the line instead of leaving a stale sentence.</p>
        </div>
        <Link className="btn" href="/register">Log your own week</Link>
      </div>
    </section>
  );
}
