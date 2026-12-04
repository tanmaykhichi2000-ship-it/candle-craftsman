import Link from "next/link";
import { inr } from "@/lib/format";
import { requireAdmin } from "@/lib/server/auth";
import { readAll } from "@/lib/server/data";
import { db } from "@/lib/server/db";
import { allOrders } from "@/lib/server/orders";
import { payments } from "@/lib/server/payments";
import type { Product } from "@/lib/types";

export default async function Dashboard() {
  await requireAdmin();
  const products = readAll<Product>("product");
  const orders = allOrders();
  const pending = (db().prepare("SELECT COUNT(*) AS n FROM reviews WHERE status = 'pending'").get() as { n: number }).n;
  const low = products.flatMap((p) => p.variants.filter((v) => v.stock <= 3).map((v) => ({ p, v })));
  const demo = products.filter((p) => p.demo).length;
  return (
    <>
      <h1>Dashboard</h1>
      <ul className="admin__stats">
        <li><strong>{orders.length}</strong> orders</li>
        <li><strong>{inr(orders.filter((o) => o.status !== "Cancelled").reduce((n, o) => n + o.quote.total, 0))}</strong> order value</li>
        <li><strong>{products.length}</strong> products</li>
        <li><strong>{pending}</strong> reviews to check</li>
      </ul>
      {!payments.connected && <p className="admin__warn">Online payment is not connected. Orders are saved as “Awaiting payment”.</p>}
      {demo > 0 && <p className="admin__warn">{demo} products are still marked as demo entries.</p>}
      <h2>Low stock</h2>
      {low.length ? (
        <ul>
          {low.map(({ p, v }) => (
            <li key={p.slug + v.id}>
              <Link href={`/admin/product/${p.slug}`}>
                {p.name} · {v.label}
              </Link>{" "}
              — {v.stock} left
            </li>
          ))}
        </ul>
      ) : (
        <p>All variants have more than three in stock.</p>
      )}
    </>
  );
}
