"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { store, useStore } from "@/lib/store";
import { lockScroll } from "@/lib/scroll";
import Brand from "./Brand";
import { useCatalog } from "./CatalogProvider";
import Icon from "./Icons";
import Search from "./Search";
import "@/styles/header.css";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/collections", label: "Collections" },
  { href: "/our-story", label: "Our Story" },
  { href: "/gifting", label: "Gifting" },
  { href: "/journal", label: "Journal" },
];
const MORE = [
  { href: "/our-craft", label: "Our Craft" },
  { href: "/fragrance-guide", label: "Fragrance Guide" },
  { href: "/contact", label: "Contact" },
  { href: "/account", label: "My Account" },
  { href: "/wishlist", label: "Wishlist" },
];

export default function Header() {
  const pathname = usePathname();
  const { settings } = useCatalog();
  const { lines, wishlist, added } = useStore();
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const [search, setSearch] = useState(false);
  // The menu remembers the page it was opened on, so navigating closes it.
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const menu = menuPath === pathname;
  const drawer = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = drawer.current;
    if (!el) return;
    if (menu && !el.open) el.showModal();
    else if (!menu && el.open) el.close();
    lockScroll(menu);
  }, [menu]);

  // an uploaded logo has no white version, so it keeps the solid header
  const overlay = pathname === "/" && !settings.announcement && !settings.logo;
  const current = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`)) || undefined;

  return (
    <>
      {settings.announcement && <p className="announce">{settings.announcement}</p>}
      <header className="header" data-overlay={overlay ? "" : undefined} style={{ viewTransitionName: "site-header" }}>
        <div className="header__bar wrap">
          <Link href="/" className="header__brand" aria-label="Candle Craftsman, home">
            <Brand logo={settings.logo} variant={overlay ? "overlay" : "bar"} />
          </Link>
          <nav className="header__nav" aria-label="Main">
            <ul>
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} aria-current={current(n.href) ? "page" : undefined}>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="header__actions">
            <button type="button" className="iconbtn" aria-label="Search" onClick={() => setSearch(true)}>
              <Icon name="search" />
            </button>
            <Link href="/account" className="iconbtn header__wide" aria-label="My account">
              <Icon name="account" />
            </Link>
            <Link href="/wishlist" className="iconbtn header__wide" aria-label={`Wishlist, ${wishlist.length} items`}>
              <Icon name="heart" />
              {wishlist.length > 0 && <span className="iconbtn__count">{wishlist.length}</span>}
            </Link>
            <button type="button" className="iconbtn" aria-label={`Cart, ${count} items`} onClick={store.openCart}>
              <Icon name="bag" />
              {count > 0 && (
                <span key={added} className="iconbtn__count">
                  {count}
                </span>
              )}
            </button>
            <button type="button" className="iconbtn header__burger" aria-label="Open menu" aria-expanded={menu} onClick={() => setMenuPath(pathname)}>
              <Icon name="menu" />
            </button>
          </div>
        </div>
      </header>

      <dialog ref={drawer} className="drawer drawer--right" aria-label="Menu" onClose={() => setMenuPath(null)} onClick={(e) => e.target === e.currentTarget && setMenuPath(null)}>
        <div className="drawer__panel">
          <div className="drawer__head">
            <Brand logo={settings.logo} />
            <button type="button" className="iconbtn" aria-label="Close menu" onClick={() => setMenuPath(null)}>
              <Icon name="close" />
            </button>
          </div>
          <nav className="drawer__body menu" aria-label="Menu">
            <ul className="menu__main">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} aria-current={current(n.href) ? "page" : undefined} onClick={() => setMenuPath(null)}>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="menu__more">
              {MORE.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} onClick={() => setMenuPath(null)}>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </dialog>

      <Search open={search} onClose={() => setSearch(false)} />
    </>
  );
}
