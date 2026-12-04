"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { inr } from "@/lib/format";
import { lockScroll } from "@/lib/scroll";
import { store, useStore } from "@/lib/store";
import CartLines from "./CartLines";
import { useCatalog } from "./CatalogProvider";
import Icon from "./Icons";
import { useQuote } from "./useQuote";

export default function CartDrawer() {
  const { cartOpen, lines } = useStore();
  const { settings } = useCatalog();
  const { quote, updating } = useQuote(cartOpen);
  const ref = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  useEffect(() => store.closeCart(), [pathname]);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (cartOpen && !el.open) el.showModal();
    else if (!cartOpen && el.open) el.close();
    if (cartOpen) lockScroll(true);
    return () => lockScroll(false);
  }, [cartOpen]);

  const toFree = quote ? Math.max(0, settings.freeShippingOver - (quote.subtotal - quote.discount)) : 0;

  return (
    <dialog ref={ref} className="drawer drawer--right" aria-label="Your cart" onClose={store.closeCart} onClick={(e) => e.target === e.currentTarget && store.closeCart()}>
      <div className="drawer__panel">
        <div className="drawer__head">
          <h2>Your cart</h2>
          <button type="button" className="iconbtn" aria-label="Close cart" onClick={store.closeCart}>
            <Icon name="close" />
          </button>
        </div>
        {lines.length === 0 ? (
          <div className="drawer__body drawer__empty">
            <p>Your cart is empty.</p>
            <Link href="/shop" className="btn" onClick={store.closeCart}>
              Shop Collection
            </Link>
          </div>
        ) : (
          <>
            <div className="drawer__body">
              <CartLines onNavigate={store.closeCart} />
              {quote?.problems.map((p, i) => (
                <p key={i} className="note note--error">
                  {p}
                </p>
              ))}
            </div>
            <div className="drawer__foot">
              {quote && <p className="muted">{toFree ? `Add ${inr(toFree)} more for free shipping.` : "Shipping is free on this order."}</p>}
              <p className="drawer__total" data-updating={updating}>
                <span>Subtotal</span>
                <span>{quote ? inr(quote.subtotal) : "…"}</span>
              </p>
              <Link href="/checkout" className="btn btn--wide" onClick={store.closeCart}>
                Checkout
              </Link>
              <Link href="/cart" className="btn btn--line btn--wide" onClick={store.closeCart}>
                View Cart
              </Link>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
