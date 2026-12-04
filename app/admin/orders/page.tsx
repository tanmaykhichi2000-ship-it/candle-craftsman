import { formatDate, inr } from "@/lib/format";
import { requireAdmin } from "@/lib/server/auth";
import { allOrders, ORDER_STATUSES } from "@/lib/server/orders";
import { updateOrderStatus } from "../actions";

export default async function Orders() {
  await requireAdmin();
  const orders = allOrders();
  return (
    <>
      <h1>Orders</h1>
      {!orders.length && <p>No orders yet.</p>}
      {orders.map((o) => (
        <article key={o.number} className="admin__order">
          <header>
            <strong>{o.number}</strong>
            <span>{formatDate(o.createdAt)}</span>
            <strong>{inr(o.quote.total)}</strong>
            <form action={updateOrderStatus}>
              <input type="hidden" name="number" value={o.number} />
              <label>
                <span className="sr-only">Status for {o.number}</span>
                <select name="status" defaultValue={o.status}>
                  {ORDER_STATUSES.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
              <button type="submit">Update</button>
            </form>
          </header>
          <ul>
            {o.quote.items.map((i) => (
              <li key={i.id}>
                {i.qty} × {i.name} ({i.variant})
              </li>
            ))}
          </ul>
          <p className="admin__muted">
            {o.address.name}, {o.address.line1} {o.address.line2}, {o.address.city}, {o.address.state} {o.address.pincode} · {o.address.phone} · {o.email}
          </p>
        </article>
      ))}
    </>
  );
}
