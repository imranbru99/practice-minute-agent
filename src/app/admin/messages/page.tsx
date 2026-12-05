import Link from "next/link";
import { formatWhen } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export default async function MessagesPage() {
  const messages = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" }, take: 80 });
  return (
    <section className="section">
      <div className="wrap stack">
        <header className="intro">
          <p className="kicker">Messages</p>
          <h1>Desk notes from the contact form</h1>
          <p className="lede">Nothing here is emailed. Open a row to add a desk note or mark it closed.</p>
        </header>
        {messages.length === 0 ? <p className="empty">No messages yet.</p> : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr><th>When</th><th>From</th><th>Topic</th><th>Status</th></tr>
              </thead>
              <tbody>
                {messages.map((message) => (
                  <tr key={message.id}>
                    <td>{formatWhen(message.createdAt)}</td>
                    <td><Link href={`/admin/messages/${message.id}`}>{message.name}</Link><br /><span className="muted">{message.email}</span></td>
                    <td>{message.topic}</td>
                    <td>{message.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
