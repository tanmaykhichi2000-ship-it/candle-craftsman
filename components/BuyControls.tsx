"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { inr } from "@/lib/format";
import { store, useStore } from "@/lib/store";
import type { Product } from "@/lib/types";
import Icon from "./Icons";

export function WishButton({ slug, name, className = "wish" }: { slug: string; name: string; className?: string }) {
  const on = useStore().wishlist.includes(slug);
  return (
    <button type="button" className={className} aria-pressed={on} aria-label={`${on ? "Remove" : "Save"} ${name} ${on ? "from" : "to"} wishlist`} onClick={() => store.toggleWish(slug)}>
      <Icon name="heart" size={20} filled={on} />
    </button>
  );
}

export function Quantity({ value, onChange, label, max = 20 }: { value: number; onChange: (n: number) => void; label: string; max?: number }) {
  return (
    <span className="qty" role="group" aria-label={label}>
      <button type="button" aria-label="Decrease quantity" onClick={() => onChange(value - 1)}>
        <Icon name="minus" size={16} />
      </button>
      <output>{value}</output>
      <button type="button" aria-label="Increase quantity" disabled={value >= Math.min(20, max)} onClick={() => onChange(value + 1)}>
        <Icon name="plus" size={16} />
      </button>
    </span>
  );
}

/** Price, size, quantity and the buying buttons, shared by the product page and Quick View. */
export default function BuyControls({ product, full }: { product: Product; full?: boolean }) {
  const router = useRouter();
  const [variantId, setVariantId] = useState(() => (product.variants.find((v) => v.stock > 0) ?? product.variants[0])?.id);
  const [qty, setQty] = useState(1);
  const variant = product.variants.find((v) => v.id === variantId);
  if (!variant) return <p className="note">This product has no price yet.</p>;
  const soldOut = variant.stock <= 0;
  const id = `${product.slug}:${variant.id}`;

  return (
    <div className="buy">
      <p className="buy__price" aria-live="polite">
        {inr(variant.price)}
        {product.demo && <span>Demo price</span>}
      </p>
      {product.variants.length > 1 && (
        <fieldset className="buy__sizes">
          <legend>Size</legend>
          {product.variants.map((v) => (
            <label key={v.id}>
              <input
                type="radio"
                name={`size-${product.slug}-${full ? "page" : "quick"}`}
                checked={v.id === variantId}
                onChange={() => {
                  setVariantId(v.id);
                  setQty(1);
                }}
              />
              <span>
                {v.label}
                {v.stock <= 0 && " (sold out)"}
              </span>
            </label>
          ))}
        </fieldset>
      )}
      <p className="buy__stock">{soldOut ? "Sold out" : variant.stock <= 5 ? `Only ${variant.stock} left` : "In stock"}</p>
      <div className="buy__row">
        <Quantity value={qty} max={variant.stock} onChange={(n) => setQty(Math.max(1, Math.min(n, variant.stock, 20)))} label="Quantity" />
        <button type="button" className="btn" disabled={soldOut} onClick={() => store.add(id, qty)}>
          Add to Cart
        </button>
        {full && <WishButton slug={product.slug} name={product.name} className="wish wish--boxed" />}
      </div>
      {full && (
        <button
          type="button"
          className="btn btn--line btn--wide"
          disabled={soldOut}
          onClick={() => {
            store.add(id, qty, false);
            router.push("/checkout");
          }}
        >
          Buy Now
        </button>
      )}
    </div>
  );
}
