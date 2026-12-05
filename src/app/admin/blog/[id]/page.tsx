import { notFound } from "next/navigation";
import { Flash } from "@/components/bits";
import { prisma } from "@/lib/prisma";
import { savePost } from "@/server/content-actions";

export default async function EditPostPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const { id } = await params;
  const query = await searchParams;
  const post = await prisma.blogPost.findUnique({ where: { id } });
  if (!post) notFound();
  return (
    <section className="section">
      <div className="narrow stack">
        <header className="intro">
          <p className="kicker">Journal</p>
          <h1>{post.title}</h1>
        </header>
        <Flash notice={query.notice} error={query.error} />
        <form action={savePost} className="form-card stack" style={{ padding: "1.1rem" }}>
          <input type="hidden" name="id" value={post.id} />
          <label className="field">
            <span>Title</span>
            <input name="title" required defaultValue={post.title} minLength={4} maxLength={120} />
          </label>
          <label className="field">
            <span>Slug</span>
            <input name="slug" required defaultValue={post.slug} maxLength={80} />
          </label>
          <label className="field">
            <span>Excerpt</span>
            <textarea name="excerpt" required defaultValue={post.excerpt} minLength={12} maxLength={240} />
          </label>
          <label className="field">
            <span>Body</span>
            <textarea name="body" required defaultValue={post.body} minLength={40} maxLength={12000} style={{ minHeight: "16rem" }} />
          </label>
          <label className="check">
            <input type="checkbox" name="published" defaultChecked={post.published} />
            <span>Published on the public journal</span>
          </label>
          <button className="btn" type="submit">Save entry</button>
        </form>
      </div>
    </section>
  );
}
