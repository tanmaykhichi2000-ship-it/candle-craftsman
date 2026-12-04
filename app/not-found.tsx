import Link from "next/link";

export default function NotFound() {
  return (
    <main className="section wrap" style={{ textAlign: "center", minHeight: "60vh" }}>
      <p className="eyebrow">404</p>
      <h1 style={{ margin: "12px 0 24px" }}>This page has burned out.</h1>
      <p style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
        <Link href="/" className="btn">
          Go home
        </Link>
        <Link href="/shop" className="btn btn--line">
          Shop Collection
        </Link>
      </p>
    </main>
  );
}
