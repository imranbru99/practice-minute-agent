import { Flash } from "@/components/bits";
import { savePost } from "@/server/content-actions";

export default async function NewPostPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const query = await searchParams;
  return (
    <section className="section">
      <div className="narrow stack">
        <header className="intro">
          <p className="kicker">Journal</p>
          <h1>New entry</h1>
          <p className="lede">Blank lines separate paragraphs. Leave the slug empty to build it from the title.</p>
        </header>
        <Flash notice={query.notice} error={query.error} />
        <form action={savePost} className="form-card stack" style={{ padding: "1.1rem" }}>
          <label className="field">
            <span>Title</span>
            <input name="title" required minLength={4} maxLength={120} />
          </label>
          <label className="field">
            <span>Slug</span>
            <input name="slug" maxLength={80} placeholder="optional" />
          </label>
          <label className="field">
            <span>Excerpt</span>
            <textarea name="excerpt" required minLength={12} maxLength={240} />
          </label>
          <label className="field">
            <span>Body</span>
            <textarea name="body" required minLength={40} maxLength={12000} style={{ minHeight: "16rem" }} />
          </label>
          <label className="check">
            <input type="checkbox" name="published" />
            <span>Published on the public journal</span>
          </label>
          <button className="btn" type="submit">Save entry</button>
        </form>
      </div>
    </section>
  );
}
