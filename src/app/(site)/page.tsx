import type { Metadata } from "next";
import Link from "next/link";
import { Stave } from "@/components/bits";
import { prisma } from "@/lib/prisma";
import { formatDay } from "@/lib/format";

export const metadata: Metadata = {
  title: {
    absolute: "Practice Minute — A weekly minute target, then the instrument, the piece, and the minutes.",
  },
  description:
    "Set a weekly minute target, log the instrument and the piece, and read the sentence PRACTICE_GAP files for the week.",
};

export default async function HomePage() {
  const posts = await prisma.blogPost.findMany({
    where: { published: true },
    orderBy: { publishedAt: "desc" },
    take: 3,
    select: { slug: true, title: true, excerpt: true, publishedAt: true },
  });

  return (
    <>
      <section className="title-page">
        <div className="wrap title-grid">
          <div>
            <p className="kicker">Walnut stand · cream sheet</p>
            <h1>Minutes at the stand, measured against the week you set.</h1>
            <p className="lede">
              Practice Minute is a practice desk, not a lesson plan. You set one weekly minute target. Each sitting records an instrument, a piece title, and whole minutes. PRACTICE_GAP compares the week with that target and files a single sentence.
            </p>
            <div className="cluster" style={{ marginTop: "1.2rem" }}>
              <Link className="btn" href="/register">Open a stand</Link>
              <Link className="btn btn-secondary" href="/worked-week">Read the worked week</Link>
            </div>
          </div>
          <aside className="sheet-card">
            <Stave ink label="Staff lines on the sample sheet" />
            <p className="sheet-meta">Target 40 · logged 35</p>
            <p className="sheet-line">Short of the minutes you set by 5.</p>
            <p className="sheet-detail">
              piano · Scale in C · 25
              <br />
              piano · River theme · 10
            </p>
          </aside>
        </div>
      </section>
      <section className="section">
        <div className="wrap stack">
          <h2>Three marks on the sheet</h2>
          <div className="grid-3">
            <article className="card">
              <h3>The target</h3>
              <p>A whole number of minutes for the Monday-to-Sunday week. The seeded stand uses 40. You can change yours from the desk. The number is yours, not a syllabus.</p>
            </article>
            <article className="card">
              <h3>The sitting</h3>
              <p>Instrument, piece title, and minutes. Piano and Scale in C is a sitting. Piano and River theme is another. The date places both in the same week.</p>
            </article>
            <article className="card">
              <h3>The filed line</h3>
              <p>Under the target, the line names the shortfall. At the target, or past it, the line says the minutes you set are in. One sentence, then the stand stops.</p>
            </article>
          </div>
          <div className="cluster">
            <Link className="btn btn-secondary" href="/stand">How the stand works</Link>
            <Link className="btn btn-secondary" href="/features">Features</Link>
            <Link className="btn btn-secondary" href="/pricing">Plans</Link>
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap stack">
          <h2>From the journal</h2>
          {posts.length === 0 ? <p className="empty">The journal has no published entries yet.</p> : null}
          <div className="grid-3">
            {posts.map((post) => (
              <article key={post.slug} className="card">
                <p className="muted">{post.publishedAt ? formatDay(post.publishedAt.toISOString().slice(0, 10)) : "Draft"}</p>
                <h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
                <p>{post.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
