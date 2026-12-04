import { formatDate } from "@/lib/format";
import { requireAdmin } from "@/lib/server/auth";
import { db } from "@/lib/server/db";

type Message = { id: number; name: string; email: string; subject: string; body: string; created_at: string };

export default async function Inbox() {
  await requireAdmin();
  const messages = db().prepare("SELECT * FROM messages ORDER BY id DESC LIMIT 100").all() as unknown as Message[];
  const subscribers = db().prepare("SELECT email FROM subscribers ORDER BY created_at DESC").all() as { email: string }[];
  const customers = db().prepare("SELECT name, email FROM customers ORDER BY id DESC").all() as { name: string; email: string }[];
  return (
    <>
      <h1>Messages &amp; customers</h1>
      <h2>Messages</h2>
      {!messages.length && <p>No messages yet.</p>}
      {messages.map((m) => (
        <article key={m.id} className="admin__order">
          <header>
            <strong>{m.subject || "No subject"}</strong>
            <span>
              {m.name} · {m.email}
            </span>
            <span>{formatDate(m.created_at)}</span>
          </header>
          <p>{m.body}</p>
        </article>
      ))}
      <h2>Newsletter ({subscribers.length})</h2>
      <p>{subscribers.map((s) => s.email).join(", ") || "No subscribers yet."}</p>
      <h2>Customers ({customers.length})</h2>
      <ul>
        {customers.map((c) => (
          <li key={c.email}>
            {c.name} · {c.email}
          </li>
        ))}
      </ul>
    </>
  );
}
