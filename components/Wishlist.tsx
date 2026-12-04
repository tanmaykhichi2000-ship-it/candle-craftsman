"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";
import { useCatalog } from "./CatalogProvider";
import { ProductGrid } from "./ProductCard";
import "@/styles/shop.css";

export default function Wishlist() {
  const { wishlist, ready } = useStore();
  const { products } = useCatalog();
  const saved = products.filter((p) => wishlist.includes(p.slug));
  if (!ready) return <p className="wrap listing__empty muted">Loading…</p>;
  if (!saved.length)
    return (
      <div className="wrap listing__empty">
        <p>Nothing saved yet. Tap the heart on any candle to keep it here.</p>
        <Link href="/shop" className="btn">
          Shop Collection
        </Link>
      </div>
    );
  return (
    <div className="wrap listing">
      <ProductGrid products={saved} heading="h2" />
    </div>
  );
}
