import type { Metadata } from "next";
import { Flash } from "@/components/bits";
import { sendMessage } from "@/server/content-actions";

export const metadata: Metadata = {
  title: "Contact",
  description: "Write to the Practice Minute stand. Messages stay on the desk and are not emailed.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string; topic?: string }>;
}) {
  const query = await searchParams;
  return (
    <section className="section">
      <div className="narrow stack">
        <header className="intro">
          <p className="kicker">Contact</p>
          <h1>Write to the stand.</h1>
          <p className="lede">Imran Ahmed reads messages from the admin desk. The form stores the note. It does not send email.</p>
        </header>
        <Flash notice={query.notice} error={query.error} />
        <form action={sendMessage} className="form-card stack" style={{ padding: "1.1rem" }}>
          <label className="field">
            <span>Name</span>
            <input name="name" required minLength={2} maxLength={80} />
          </label>
          <label className="field">
            <span>Email</span>
            <input name="email" type="email" required autoComplete="email" />
          </label>
          <label className="field">
            <span>Topic</span>
            <input name="topic" required defaultValue={query.topic || ""} maxLength={80} />
          </label>
          <label className="field">
            <span>Message</span>
            <textarea name="body" required minLength={10} maxLength={2000} placeholder="What should the stand know?" />
          </label>
          <button className="btn" type="submit">Send to the desk</button>
        </form>
        <p className="muted">Email: me@imrandev.bd · GitHub: github.com/imranbru99</p>
      </div>
    </section>
  );
}
