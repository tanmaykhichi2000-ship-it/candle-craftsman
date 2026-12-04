"use client";

import Link from "next/link";
import { inr } from "@/lib/format";
import { store, useStore } from "@/lib/store";
import { Quantity } from "./BuyControls";
import { useCatalog } from "./CatalogProvider";
import { Cover } from "./ProductCard";
import "@/styles/bag.css";

/** The items in the cart, used by the drawer and the cart page. */
export default function CartLines({ onNavigate }: { onNavigate?: () => void }) {
  const { lines } = useStore();
  const { products } = useCatalog();
  return (
    <ul className="lines">
      {lines.map((line) => {
        const [slug, variantId] = line.id.split(":");
        const product = products.find((p) => p.slug === slug);
        const variant = product?.variants.find((v) => v.id === variantId);
        if (!product || !variant)
          return (
            <li key={line.id} className="line line--gone">
              <p>This item is no longer available.</p>
              <button type="button" className="textlink" onClick={() => store.setQty(line.id, 0)}>
                Remove
              </button>
            </li>
          );
        return (
          <li key={line.id} className="line">
            <Link href={`/products/${slug}`} className="line__media" tabIndex={-1} aria-hidden="true" onClick={onNavigate}>
              <Cover product={product} sizes="96px" alt="" />
            </Link>
            <div className="line__info">
              <Link href={`/products/${slug}`} className="line__name" onClick={onNavigate}>
                {product.name}
              </Link>
              <p className="muted">
                {variant.label} · {inr(variant.price)}
              </p>
              <div className="line__controls">
                <Quantity value={line.qty} max={variant.stock} onChange={(n) => store.setQty(line.id, n)} label={`Quantity of ${product.name}`} />
                <button type="button" className="line__remove" onClick={() => store.setQty(line.id, 0)}>
                  Remove
                </button>
              </div>
            </div>
            <p className="line__total">{inr(variant.price * line.qty)}</p>
          </li>
        );
      })}
    </ul>
  );
}
