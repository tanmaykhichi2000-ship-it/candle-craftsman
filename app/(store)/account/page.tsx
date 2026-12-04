import type { Metadata } from "next";
import Link from "next/link";
import { logout } from "@/app/actions";
import AccountForms from "@/components/AccountForms";
import Crumbs from "@/components/Crumbs";
import PageIntro from "@/components/PageIntro";
import { formatDate, inr } from "@/lib/format";
import { getCustomer } from "@/lib/server/auth";
import { ordersFor } from "@/lib/server/orders";
import "@/styles/pages.css";

export const metadata: Metadata = { title: "My Account", robots: { index: false } };

export default async function Account() {
  const customer = await getCustomer();
  const orders = customer ? ordersFor(customer.id) : [];
  return (
    <>
      <Crumbs trail={[["/account", "My Account"]]} />
      <PageIntro title={customer ? `Welcome, ${customer.name}` : "My Account"} />
      <div className="wrap narrow account">
        {customer ? (
          <>
            <section>
              <h2>Order history</h2>
              {orders.length ? (
                <ul className="orders">
                  {orders.map((o) => (
                    <li key={o.number}>
                      <Link href={`/order/${o.number}?key=${o.access}`}>
                        <strong>{o.number}</strong>
                        <span>{formatDate(o.createdAt)}</span>
                        <span>{o.status}</span>
                        <span>{inr(o.quote.total)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="muted">No orders yet.</p>
              )}
            </section>
            <section>
              <h2>Details</h2>
              <p>{customer.email}</p>
              <p>
                <Link href="/wishlist" className="textlink">
                  Your wishlist
                </Link>
              </p>
              <form action={logout}>
                <button type="submit" className="btn btn--line">
                  Sign out
                </button>
              </form>
            </section>
          </>
        ) : (
          <AccountForms />
        )}
      </div>
    </>
  );
}
