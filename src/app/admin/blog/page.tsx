import Link from "next/link";
import { Flash } from "@/components/bits";
import { formatWhen } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export default async function AdminBlogPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const query = await searchParams;
  const posts = await prisma.blogPost.findMany({ orderBy: { updatedAt: "desc" } });
  return (
    <section className="section">
      <div className="wrap stack">
        <header className="intro">
          <p className="kicker">Journal</p>
          <h1>Entries</h1>
          <p className="lede">Published entries appear on the public journal. Drafts stay here.</p>
        </header>
        <Flash notice={query.notice} error={query.error} />
        <Link className="btn" href="/admin/blog/new">New entry</Link>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr><th>Title</th><th>Status</th><th>Updated</th></tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr key={post.id}>
                  <td><Link href={`/admin/blog/${post.id}`}>{post.title}</Link></td>
                  <td>{post.published ? "Published" : "Draft"}</td>
                  <td>{formatWhen(post.updatedAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
