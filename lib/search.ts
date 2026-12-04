import type { Catalog, Product } from "./types";

/** Every word typed must appear somewhere in the product's own details or its families. */
export function matches(p: Product, query: string, catalog: Pick<Catalog, "collections" | "fragrances">) {
  const names = (slugs: string[], list: { slug: string; name: string }[]) => slugs.map((s) => list.find((x) => x.slug === s)?.name ?? "").join(" ");
  const text = [p.name, p.short, p.description, p.notesTop, p.notesHeart, p.notesBase, names(p.collections, catalog.collections), names(p.fragrances, catalog.fragrances)]
    .join(" ")
    .toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => text.includes(word));
}
