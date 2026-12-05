import { notFound } from "next/navigation";
import { Flash } from "@/components/bits";
import { formatWhen } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { updateMessage } from "@/server/content-actions";

export default async function MessagePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const { id } = await params;
  const query = await searchParams;
  const message = await prisma.contactMessage.findUnique({ where: { id } });
  if (!message) notFound();
  return (
    <section className="section">
      <div className="narrow stack">
        <header className="intro">
          <p className="kicker">{message.status}</p>
          <h1>{message.topic}</h1>
          <p className="lede">{message.name} · {message.email} · {formatWhen(message.createdAt)}</p>
        </header>
        <Flash notice={query.notice} error={query.error} />
        <div className="card"><p>{message.body}</p></div>
        <form action={updateMessage} className="form-card stack" style={{ padding: "1.1rem" }}>
          <input type="hidden" name="id" value={message.id} />
          <label className="field">
            <span>Status</span>
            <select name="status" defaultValue={message.status}>
              <option value="open">Open</option>
              <option value="closed">Closed</option>
            </select>
          </label>
          <label className="field">
            <span>Desk note</span>
            <textarea name="deskNote" defaultValue={message.deskNote} maxLength={500} placeholder="A note for the stand, not an email." />
          </label>
          <button className="btn" type="submit">Save message</button>
        </form>
      </div>
    </section>
  );
}
