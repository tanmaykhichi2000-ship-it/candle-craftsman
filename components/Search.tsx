"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { coverImages, fromPrice, inr } from "@/lib/format";
import { lockScroll } from "@/lib/scroll";
import { matches } from "@/lib/search";
import { useCatalog } from "./CatalogProvider";
import Icon from "./Icons";
import Picture from "./Picture";
import "@/styles/search.css";

export default function Search({ open, onClose }: { open: boolean; onClose: () => void }) {
  const catalog = useCatalog();
  const router = useRouter();
  const ref = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const found = query.trim() ? catalog.products.filter((p) => matches(p, query, catalog)) : [];

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) {
      el.showModal();
      input.current?.focus();
      lockScroll(true);
    } else if (!open && el.open) {
      el.close();
      lockScroll(false);
    }
  }, [open]);

  const close = () => {
    lockScroll(false);
    onClose();
  };

  return (
    <dialog ref={ref} className="search" aria-label="Search" onClose={close} onClick={(e) => e.target === e.currentTarget && close()}>
      <div className="search__panel">
        <form
          className="wrap search__form"
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            close();
            router.push(`/shop?q=${encodeURIComponent(query.trim())}`);
          }}
        >
          <Icon name="search" />
          <input ref={input} type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search candles and fragrances" aria-label="Search candles and fragrances" />
          <button type="button" className="iconbtn" aria-label="Close search" onClick={close}>
            <Icon name="close" />
          </button>
        </form>
        <div className="wrap search__results" aria-live="polite">
          {!query.trim() ? (
            <ul className="search__suggest">
              {catalog.collections.map((c) => (
                <li key={c.slug}>
                  <Link href={`/collections/${c.slug}`} onClick={close}>
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          ) : found.length ? (
            <ul className="search__list">
              {found.slice(0, 6).map((p) => (
                <li key={p.slug}>
                  <Link href={`/products/${p.slug}`} onClick={close}>
                    <Picture src={coverImages(p, catalog.products)[0] ?? ""} alt="" sizes="64px" />
                    <span>
                      <strong>{p.name}</strong>
                      <small>{inr(fromPrice(p))}</small>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted">Nothing matches “{query.trim()}”.</p>
          )}
        </div>
      </div>
    </dialog>
  );
}
