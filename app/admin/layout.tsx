import type { Metadata } from "next";
import Link from "next/link";
import { KINDS } from "@/lib/server/admin-schema";
import { isAdmin } from "@/lib/server/auth";
import { adminLogout } from "./actions";
import "@/styles/admin.css";

export const metadata: Metadata = { title: "Store admin", robots: { index: false, follow: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const signedIn = await isAdmin();
  return (
    <div className="admin">
      {signedIn && (
        <nav className="admin__nav" aria-label="Admin">
          <Link href="/admin" className="admin__brand">
            Candle Craftsman
          </Link>
          <p>Store</p>
          <Link href="/admin/orders">Orders</Link>
          <Link href="/admin/inbox">Messages &amp; customers</Link>
          <Link href="/admin/reviews">Reviews</Link>
          <p>Content</p>
          {Object.entries(KINDS).map(([kind, k]) => (
            <Link key={kind} href={k.single ? `/admin/${kind}/${k.single}` : `/admin/${kind}`}>
              {k.label}
            </Link>
          ))}
          <p>Session</p>
          <Link href="/">View store</Link>
          <form action={adminLogout}>
            <button type="submit">Sign out</button>
          </form>
        </nav>
      )}
      <main className="admin__main">{children}</main>
    </div>
  );
}
