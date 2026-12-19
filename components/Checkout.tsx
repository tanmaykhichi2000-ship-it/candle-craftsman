"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { placeOrder } from "@/app/actions";
import { inr } from "@/lib/format";
import { store, useStore } from "@/lib/store";
import { CouponForm, Totals } from "./CartPage";
import { useQuote } from "./useQuote";
import "@/styles/bag.css";

const FIELDS = [
  { name: "name", label: "Full name", auto: "name" },
  { name: "phone", label: "Phone", auto: "tel", type: "tel" },
  { name: "line1", label: "Address", auto: "address-line1" },
  { name: "line2", label: "Apartment, landmark (optional)", auto: "address-line2", optional: true },
  { name: "city", label: "City", auto: "address-level2" },
  { name: "state", label: "State", auto: "address-level1" },
  { name: "pincode", label: "PIN code", auto: "postal-code", mode: "numeric" as const },
];

export default function Checkout({ email }: { email: string }) {
  const { lines, coupon, ready } = useStore();
  const { quote, updating } = useQuote();
  const [error, setError] = useState("");
  const [placed, setPlaced] = useState(false);
  const [pending, start] = useTransition();
  const router = useRouter();

  if (placed) return <p className="wrap listing__empty muted">Opening your order…</p>;
  if (!ready) return <p className="wrap listing__empty muted">Loading your cart…</p>;
  if (!lines.length)
    return (
      <div className="wrap listing__empty">
        <p>Your cart is empty.</p>
        <Link href="/shop" className="btn">
          Shop Collection
        </Link>
      </div>
    );

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const { email, ...address } = data;
    setError("");
    start(async () => {
      try {
        const result = await placeOrder({ lines, coupon, email, address: address as never });
        if (!result.ok) return setError(result.message);
        setPlaced(true);
        store.clear();
        router.push(result.url);
      } catch {
        setError("The order could not be saved. Please try again.");
      }
    });
  };

  return (
    <div className="wrap checkout">
      <form onSubmit={submit} className="form" id="checkout">
        <h2>Contact</h2>
        <label className="field">
          Email
          <input name="email" type="email" required autoComplete="email" defaultValue={email} />
        </label>
        <h2>Delivery address</h2>
        {FIELDS.map((f) => (
          <label key={f.name} className="field">
            {f.label}
            <input name={f.name} type={f.type ?? "text"} required={!f.optional} autoComplete={f.auto} inputMode={f.mode} maxLength={f.name === "pincode" ? 6 : 160} />
          </label>
        ))}
        <h2>Payment</h2>
        <p className="note">Online payment is not connected yet. Placing your order saves it as “Awaiting payment”. No money is taken.</p>
      </form>
      <aside className="summary" aria-label="Order summary">
        <h2>Your order</h2>
        <ul className="summary__items">
          {quote?.items.map((i) => (
            <li key={i.id}>
              <span>
                {i.qty} × {i.name} <small>{i.variant}</small>
              </span>
              <span>{inr(i.price * i.qty)}</span>
            </li>
          ))}
        </ul>
        {quote?.problems.map((p, i) => (
          <p key={i} className="note note--error">
            {p}
          </p>
        ))}
        <CouponForm quote={quote} />
        <Totals quote={quote} />
        {error && (
          <p className="note note--error" role="alert">
            {error}
          </p>
        )}
        <button type="submit" form="checkout" className="btn btn--wide" disabled={pending || updating || !quote?.items.length || quote.problems.length > 0}>
          {pending ? "Saving order…" : "Place order"}
        </button>
        <p className="note">
          By placing your order you agree to our <Link href="/terms">terms</Link> and <Link href="/returns">returns policy</Link>. Our{" "}
          <Link href="/privacy">privacy policy</Link> explains how we use your details.
        </p>
      </aside>
    </div>
  );
}
