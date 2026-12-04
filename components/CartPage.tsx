"use client";

import { useState } from "react";
import Link from "next/link";
import { inr } from "@/lib/format";
import { store, useStore } from "@/lib/store";
import type { Quote } from "@/lib/types";
import CartLines from "./CartLines";
import { useQuote } from "./useQuote";

export function Totals({ quote }: { quote: Quote | null }) {
  const value = (n: number | undefined) => (n === undefined ? "…" : inr(n));
  return (
    <dl className="totals">
      <div>
        <dt>Subtotal</dt>
        <dd>{value(quote?.subtotal)}</dd>
      </div>
      {quote && quote.discount > 0 && (
        <div>
          <dt>Discount ({quote.coupon})</dt>
          <dd>−{inr(quote.discount)}</dd>
        </div>
      )}
      <div>
        <dt>Shipping</dt>
        <dd>{quote && quote.shipping === 0 ? "Free" : value(quote?.shipping)}</dd>
      </div>
      <div className="totals__total">
        <dt>Total</dt>
        <dd>{value(quote?.total)}</dd>
      </div>
    </dl>
  );
}

export function CouponForm({ quote }: { quote: Quote | null }) {
  const { coupon } = useStore();
  const [code, setCode] = useState<string | null>(null);
  return (
    <form
      className="coupon"
      onSubmit={(e) => {
        e.preventDefault();
        store.setCoupon((code ?? coupon).trim().toUpperCase());
      }}
    >
      <input className="input" aria-label="Coupon code" placeholder="Coupon code" value={code ?? coupon} onChange={(e) => setCode(e.target.value)} />
      <button type="submit" className="btn btn--line">
        Apply
      </button>
      <p role="status">{quote?.couponMessage}</p>
    </form>
  );
}

export default function CartPage() {
  const { lines, ready } = useStore();
  const { quote, failed } = useQuote();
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
  return (
    <div className="wrap checkout">
      <div>
        <CartLines />
        <p>
          <Link href="/shop" className="textlink">
            Continue shopping
          </Link>
        </p>
      </div>
      <aside className="summary" aria-label="Order summary">
        <h2>Summary</h2>
        {quote?.problems.map((p, i) => (
          <p key={i} className="note note--error">
            {p}
          </p>
        ))}
        {failed && <p className="note note--error">Prices couldn’t be checked. Refresh to try again.</p>}
        <CouponForm quote={quote} />
        <Totals quote={quote} />
        <Link href="/checkout" className="btn btn--wide">
          Checkout
        </Link>
        <p className="summary__help">
          <Link href="/shipping">Shipping</Link> · <Link href="/returns">Returns</Link> · <Link href="/contact">Questions</Link>
        </p>
      </aside>
    </div>
  );
}
