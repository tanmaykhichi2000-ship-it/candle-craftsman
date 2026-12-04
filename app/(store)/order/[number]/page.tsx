import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Totals } from "@/components/CartPage";
import PageIntro from "@/components/PageIntro";
import { formatDate, inr } from "@/lib/format";
import { getCustomer } from "@/lib/server/auth";
import { findOrder } from "@/lib/server/orders";
import { payments } from "@/lib/server/payments";
import "@/styles/bag.css";

export const metadata: Metadata = { title: "Your order", robots: { index: false, follow: false } };

export default async function OrderPage({ params, searchParams }: PageProps<"/order/[number]">) {
  await connection();
  const { number } = await params;
  const { key } = await searchParams;
  const found = findOrder(number);
  const customer = await getCustomer();
  // Only the private link from checkout, or the signed-in buyer, may see an order.
  if (!found || (found.access !== key && (!customer || found.customerId !== customer.id))) notFound();
  const { order } = found;
  return (
    <>
      <PageIntro eyebrow={formatDate(order.createdAt)} title={`Order ${order.number}`} intro={`Status: ${order.status}`} />
      <div className="wrap narrow order">
        {order.status === "Awaiting payment" && !payments.connected && (
          <p className="note">Your order has been saved. Online payment isn’t connected yet, so no money has been taken and the order isn’t confirmed until payment is arranged.</p>
        )}
        <ul className="summary__items">
          {order.quote.items.map((i) => (
            <li key={i.id}>
              <span>
                {i.qty} × {i.name} <small>{i.variant}</small>
              </span>
              <span>{inr(i.price * i.qty)}</span>
            </li>
          ))}
        </ul>
        <Totals quote={order.quote} />
        <h2>Delivery to</h2>
        <address>
          {order.address.name}
          <br />
          {order.address.line1} {order.address.line2}
          <br />
          {order.address.city}, {order.address.state} {order.address.pincode}
          <br />
          {order.address.phone} · {order.email}
        </address>
        <p className="muted">Keep this page’s address to check your order. No confirmation email is sent yet.</p>
        <Link href="/shop" className="btn">
          Continue shopping
        </Link>
      </div>
    </>
  );
}
