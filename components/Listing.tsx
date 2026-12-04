"use client";

import { useState } from "react";
import { fromPrice, inr } from "@/lib/format";
import { matches } from "@/lib/search";
import { useCatalog } from "./CatalogProvider";
import Icon from "./Icons";
import { ProductGrid } from "./ProductCard";
import "@/styles/shop.css";

const SORTS = { featured: "Featured", new: "Newest", low: "Price: low to high", high: "Price: high to low", name: "Name: A to Z" };
type Sort = keyof typeof SORTS;

const toggle = (list: string[], value: string) => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);

/** Search, filter and sort over a set of products. `scope` limits it to one collection. */
/** `preset` opens the list already filtered, for links such as /shop?fragrance=woody-earthy. */
export default function Listing({ scope, initialQuery = "", preset = {} }: { scope?: string; initialQuery?: string; preset?: { collections?: string[]; fragrances?: string[] } }) {
  const catalog = useCatalog();
  const all = scope ? catalog.products.filter((p) => p.collections.includes(scope)) : catalog.products;
  const top = Math.max(0, ...all.map(fromPrice));
  const bands = [
    { id: "low", label: `Under ${inr(1500)}`, test: (n: number) => n < 1500 },
    { id: "mid", label: `${inr(1500)} – ${inr(3000)}`, test: (n: number) => n >= 1500 && n <= 3000 },
    { id: "high", label: `Over ${inr(3000)}`, test: (n: number) => n > 3000 },
  ].filter((b) => all.some((p) => b.test(fromPrice(p))));

  const [query, setQuery] = useState(initialQuery);
  const [collections, setCollections] = useState<string[]>(() => (preset.collections ?? []).filter((s) => catalog.collections.some((c) => c.slug === s)));
  const [fragrances, setFragrances] = useState<string[]>(() => (preset.fragrances ?? []).filter((s) => catalog.fragrances.some((f) => f.slug === s)));
  const [prices, setPrices] = useState<string[]>([]);
  const [sort, setSort] = useState<Sort>("featured");
  // a filtered link opens with the filters showing, so the visitor can see and undo them
  const [open, setOpen] = useState(() => Boolean(preset.collections?.length || preset.fragrances?.length));

  const shown = all
    .filter(
      (p) =>
        (!query.trim() || matches(p, query, catalog)) &&
        (!collections.length || p.collections.some((c) => collections.includes(c))) &&
        (!fragrances.length || p.fragrances.some((f) => fragrances.includes(f))) &&
        (!prices.length || bands.some((b) => prices.includes(b.id) && b.test(fromPrice(p)))),
    )
    .sort((a, b) => {
      if (sort === "low") return fromPrice(a) - fromPrice(b);
      if (sort === "high") return fromPrice(b) - fromPrice(a);
      if (sort === "name") return a.name.localeCompare(b.name);
      if (sort === "new") return Number(b.isNew) - Number(a.isNew);
      return Number(b.featured) - Number(a.featured);
    });

  const active = collections.length + fragrances.length + prices.length;
  const clear = () => {
    setCollections([]);
    setFragrances([]);
    setPrices([]);
    setQuery("");
  };

  const group = (title: string, options: { id: string; label: string }[], chosen: string[], set: (v: string[]) => void) =>
    options.length > 0 && (
      <fieldset className="filters__group">
        <legend>{title}</legend>
        {options.map((o) => (
          <label key={o.id}>
            <input type="checkbox" checked={chosen.includes(o.id)} onChange={() => set(toggle(chosen, o.id))} />
            {o.label}
          </label>
        ))}
      </fieldset>
    );

  if (!all.length) return <p className="listing__empty wrap">No products have been added to this collection yet.</p>;

  return (
    <div className="listing wrap">
      <div className="toolbar">
        <button type="button" className="toolbar__filter" aria-expanded={open} aria-controls="filters" onClick={() => setOpen(!open)}>
          <Icon name="filter" size={18} />
          Filter{active > 0 && ` (${active})`}
        </button>
        <label className="toolbar__search">
          <Icon name="search" size={18} />
          <span className="sr-only">Search these products</span>
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search" />
        </label>
        <p className="toolbar__count" role="status">
          {shown.length} {shown.length === 1 ? "product" : "products"}
        </p>
        <label className="toolbar__sort">
          <span>Sort</span>
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
            {Object.entries(SORTS).map(([id, label]) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div id="filters" className="filters" hidden={!open}>
        {!scope && group("Collection", catalog.collections.map((c) => ({ id: c.slug, label: c.name })), collections, setCollections)}
        {group("Fragrance", catalog.fragrances.map((f) => ({ id: f.slug, label: f.name })), fragrances, setFragrances)}
        {top > 0 && group("Price", bands, prices, setPrices)}
        {(active > 0 || query) && (
          <button type="button" className="textlink filters__clear" onClick={clear}>
            Clear all
          </button>
        )}
      </div>

      {shown.length ? (
        <ProductGrid products={shown} heading="h2" />
      ) : (
        <div className="listing__empty">
          <p>No candles match these choices.</p>
          <button type="button" className="btn btn--line" onClick={clear}>
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
