import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatDay } from "@/lib/format";

export const metadata: Metadata = {
  title: "Journal",
  description: "Notes on the weekly target, sittings, PRACTICE_GAP, and the roles on the practice stand.",
};

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({
    where: { published: true },
    orderBy: { publishedAt: "desc" },
    include: { author: { select: { name: true } } },
  });
  return (
    <section className="section">
      <div className="narrow stack">
        <header className="intro">
          <p className="kicker">Journal</p>
          <h1>Notes from the stand.</h1>
          <p className="lede">How the target, the sitting, and the filed line fit together. Each entry is a real explanation of this install.</p>
        </header>
        {posts.length === 0 ? <p className="empty">No journal entries are published.</p> : null}
        {posts.map((post) => (
          <article key={post.id} className="card stack">
            <p className="muted">
              {post.publishedAt ? formatDay(post.publishedAt.toISOString().slice(0, 10)) : "Unscheduled"}
              {post.author ? ` · ${post.author.name}` : ""}
            </p>
            <h2><Link href={`/blog/${post.slug}`}>{post.title}</Link></h2>
            <p>{post.excerpt}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
