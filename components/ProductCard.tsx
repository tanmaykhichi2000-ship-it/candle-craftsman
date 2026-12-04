"use client";

import Link from "next/link";
import { coverImages, fromPrice, inr } from "@/lib/format";
import { store } from "@/lib/store";
import type { Product } from "@/lib/types";
import { WishButton } from "./BuyControls";
import { useCatalog } from "./CatalogProvider";
import Icon from "./Icons";
import Picture from "./Picture";
import "@/styles/card.css";

const SIZES = "(max-width: 700px) 50vw, (max-width: 1100px) 33vw, 320px";

/** One picture for a product; a gift set is composed from the candles inside it. */
export function Cover({ product, sizes, preload, alt }: { product: Product; sizes: string; preload?: boolean; alt?: string }) {
  const { products } = useCatalog();
  const images = coverImages(product, products);
  const label = alt ?? `${product.name} candle`;
  if (images.length <= 1) return <Picture src={images[0] ?? ""} alt={label} sizes={sizes} preload={preload} />;
  const shown = images.slice(0, 4);
  return (
    <span className="coverset" data-count={shown.length}>
      {shown.map((src, i) => (
        <Picture key={src} src={src} alt={i === 0 ? label : ""} sizes={sizes} preload={preload} />
      ))}
    </span>
  );
}

export default function ProductCard({ product, heading = "h3" }: { product: Product; heading?: "h2" | "h3" }) {
  const Heading = heading;
  const available = product.variants.filter((v) => v.stock > 0);
  const several = product.variants.length > 1;
  const action = !available.length ? "Sold out" : several ? "Choose size" : "Add to cart";
  const { fragrances } = useCatalog();
  // until a description is written, the card names the fragrance families
  const short = product.short || fragrances.filter((f) => product.fragrances.includes(f.slug)).map((f) => f.name).join(", ");
  return (
    <article className="card">
      <div className="card__media">
        <Link href={`/products/${product.slug}`} tabIndex={-1} aria-hidden="true">
          <Cover product={product} sizes={SIZES} alt="" />
        </Link>
        {(!available.length || product.demo) && <span className="card__tag">{!available.length ? "Sold out" : "Demo"}</span>}
        <WishButton slug={product.slug} name={product.name} />
        <div className="card__actions">
          <button type="button" aria-label={`Quick view: ${product.name}`} onClick={() => store.quickView(product.slug)}>
            <span className="card__icon">
              <Icon name="eye" size={18} />
            </span>
            <span className="card__label">Quick view</span>
          </button>
          <button
            type="button"
            aria-label={`${action}: ${product.name}`}
            disabled={!available.length}
            onClick={() => (several ? store.quickView(product.slug) : store.add(`${product.slug}:${available[0].id}`))}
          >
            <span className="card__icon">
              <Icon name="plus" size={18} />
            </span>
            <span className="card__label">{action}</span>
          </button>
        </div>
      </div>
      <Heading className="card__name">
        <Link href={`/products/${product.slug}`}>{product.name}</Link>
      </Heading>
      <p className="card__price">
        {several && "From "}
        {inr(fromPrice(product))}
      </p>
      {short && <p className="card__short">{short}</p>}
    </article>
  );
}

export function ProductGrid({ products, heading }: { products: Product[]; heading?: "h2" | "h3" }) {
  return (
    <ul className="grid">
      {products.map((p) => (
        <li key={p.slug}>
          <ProductCard product={p} heading={heading} />
        </li>
      ))}
    </ul>
  );
}
