import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pieces",
  description: "A piece title is the name you give the music you sat with, stored beside the instrument and the minutes.",
};

export default function PiecesPage() {
  return (
    <section className="section">
      <div className="narrow stack">
        <p className="kicker">Pieces</p>
        <h1>The title is yours. The instrument is a word.</h1>
        <div className="prose">
          <p>Practice Minute does not keep a catalog of published works and it does not sell sheet music. The piece title is the name you type. Scale in C, River theme, Open chords, and Hanon no. 1 are all valid titles. Two to eighty characters, letters, numbers, and simple punctuation.</p>
          <p>The instrument is shorter. It is letters, two to thirty-two, with spaces between words, and it is stored in lowercase. Piano, cello, guitar, and french horn pass. A sentence about the room does not, because the field is the instrument and not a description of the sitting.</p>
          <p>The repertoire page on the desk groups your sittings by instrument and title and adds the minutes. River theme played on two different days stays one piece with a larger sum. The same title on a different instrument stays separate, because the instrument is part of the sitting.</p>
          <p>Minutes are whole numbers from 1 to 1440. Twenty-five is stored as 25. A decimal is rejected before it can reach the week sum. The desk does not round a fraction, because a fraction was never a whole minute.</p>
        </div>
        <Link className="btn btn-secondary" href="/faq">Questions about filing</Link>
      </div>
    </section>
  );
}
