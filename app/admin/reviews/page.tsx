import { requireAdmin } from "@/lib/server/auth";
import { db } from "@/lib/server/db";
import type { Review } from "@/lib/types";
import { moderateReview } from "../actions";

export default async function Reviews() {
  await requireAdmin();
  const reviews = db().prepare("SELECT id, product, name, rating, title, body, status FROM reviews ORDER BY id DESC").all() as unknown as Review[];
  return (
    <>
      <h1>Reviews</h1>
      {!reviews.length && <p>No reviews yet. Only reviews you approve appear in the store.</p>}
      {reviews.map((r) => (
        <article key={r.id} className="admin__order">
          <header>
            <strong>{r.product}</strong>
            <span>
              {r.name} · {r.rating}/5
            </span>
            <span>{r.status}</span>
          </header>
          <p>
            <strong>{r.title}</strong> {r.body}
          </p>
          <form action={moderateReview}>
            <input type="hidden" name="id" value={r.id} />
            <button type="submit" name="status" value="approved">Approve</button>
            <button type="submit" name="status" value="rejected">Reject</button>
          </form>
        </article>
      ))}
    </>
  );
}
