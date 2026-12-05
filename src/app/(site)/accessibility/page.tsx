import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Accessibility",
  description: "How Practice Minute handles keyboard use, contrast, labels, and the light or dark sheet.",
};

export default function AccessibilityPage() {
  return (
    <section className="section">
      <div className="narrow prose stack">
        <p className="kicker">Accessibility</p>
        <h1>A sheet you can read and a stand you can operate.</h1>
        <p>Pages use one main landmark and a skip link to it. Navigation is a list of links. Forms pair each control with a visible label. The delete controls ask for a confirmation checkbox so a single keypress does not remove a sitting or an account.</p>
        <p>The light theme is cream paper and walnut ink. The dark theme is night walnut and cream type. The toggle is a button with an aria-pressed state. The choice is stored locally so the next visit opens in the same theme before the page paints.</p>
        <p>Staff lines under the bar are marked as images with a text label, and the same motif in the footer is marked the same way, so the decoration is not a string of empty boxes for a screen reader.</p>
        <p>Tables include column headers. The filed sentence is text, not color alone: the words say whether the week is short or the minutes you set are in. If a control is hard to use, write to me@imrandev.bd and name the page.</p>
      </div>
    </section>
  );
}
