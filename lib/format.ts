import type { Product } from "./types";

export const inr = (value: number) => `₹${value.toLocaleString("en-IN")}`;
export const fromPrice = (p: Product) => (p.variants.length ? Math.min(...p.variants.map((v) => v.price)) : 0);
export const inStock = (p: Product) => p.variants.some((v) => v.stock > 0);
export const isRemote = (src: string) => src.startsWith("https://images.unsplash.com/");
export const formatDate = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

/** The one or more pictures that stand for a product; a gift set borrows its contents'. */
export function coverImages(p: Product, all: Product[]): string[] {
  if (p.images.length) return [p.images[0]];
  return p.includes.map((slug) => all.find((x) => x.slug === slug)?.images[0]).filter((s): s is string => Boolean(s));
}

/** Related products: shared collections first, then shared fragrances. */
export function related(p: Product, all: Product[], count = 4) {
  const score = (o: Product) =>
    o.collections.filter((c) => p.collections.includes(c)).length * 2 + o.fragrances.filter((f) => p.fragrances.includes(f)).length;
  return all
    .filter((o) => o.slug !== p.slug)
    .sort((a, b) => score(b) - score(a))
    .slice(0, count);
}
