import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/bits";
import { prisma } from "@/lib/prisma";
import { formatDay } from "@/lib/format";

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post || !post.published) return { title: "Journal" };
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({ params }: Params) {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({
    where: { slug },
    include: { author: { select: { name: true } } },
  });
  if (!post || !post.published) notFound();
  return (
    <article className="section">
      <div className="narrow stack">
        <p className="kicker">Journal</p>
        <h1>{post.title}</h1>
        <p className="muted">
          {post.publishedAt ? formatDay(post.publishedAt.toISOString().slice(0, 10)) : ""}
          {post.author ? ` · ${post.author.name}` : ""}
        </p>
        <p className="lede">{post.excerpt}</p>
        <ArticleBody body={post.body} />
        <Link className="btn btn-secondary" href="/blog">All notes</Link>
      </div>
    </article>
  );
}
