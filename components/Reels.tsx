"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { lockScroll } from "@/lib/scroll";
import Icon from "./Icons";
import Picture from "./Picture";
import Text from "./Text";
import "@/styles/reels.css";

export type ReelProduct = { slug: string; name: string; price: string; image: string };
export type ReelItem = { slug: string; title: string; video: string; poster: string; product: ReelProduct | null };

const PlayMark = () => (
  <span className="reel__mark" aria-hidden="true">
    <svg viewBox="0 0 24 24" width="12" height="12">
      <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" />
    </svg>
  </span>
);

/** The product shown in a clip, as a small card along its foot. */
function ProductChip({ product, onNavigate }: { product: ReelProduct; onNavigate?: () => void }) {
  return (
    <Link href={`/products/${product.slug}`} className="reel__chip" onClick={onNavigate}>
      {product.image && <Picture src={product.image} alt="" sizes="48px" className="reel__thumb" />}
      <span className="reel__chipText">
        <span>{product.name}</span>
        <span className="reel__price">{product.price}</span>
      </span>
      <span className="reel__go" aria-hidden="true">
        <Icon name="arrow" size={16} />
      </span>
    </Link>
  );
}

/** A tile plays silently while it is on screen, with a thin progress line; tapping it opens the clip with sound. */
function Tile({ reel, onOpen }: { reel: ReelItem; onOpen: () => void }) {
  const video = useRef<HTMLVideoElement>(null);
  const tile = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const el = video.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const watch = new IntersectionObserver(([entry]) => (entry.isIntersecting ? el.play().catch(() => {}) : el.pause()), { threshold: 0.6 });
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  const progress = () => {
    const el = video.current;
    if (el?.duration) tile.current?.style.setProperty("--progress", String(el.currentTime / el.duration));
  };

  return (
    <li ref={tile} className="reel">
      <button type="button" className="reel__play" onClick={onOpen} aria-label={`Play video: ${reel.title || reel.product?.name || "Candle Craftsman"}`}>
        <video ref={video} src={reel.video} poster={reel.poster || undefined} muted loop playsInline preload="metadata" aria-hidden="true" tabIndex={-1} onTimeUpdate={progress} />
        <span className="reel__progress" aria-hidden="true" />
        <PlayMark />
        {reel.title && <span className="reel__title">{reel.title}</span>}
      </button>
      {reel.product && <ProductChip product={reel.product} />}
    </li>
  );
}

export default function Reels({ title, reels, standIns, instagram }: { title: string; reels: ReelItem[]; standIns: ReelProduct[]; instagram: string }) {
  const row = useRef<HTMLUListElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<ReelItem | null>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (open) lockScroll(true);
  }, [open]);

  // the arrows dim at either end of the row
  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const update = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const close = () => dialog.current?.close();
  const step = (direction: 1 | -1) => {
    const el = row.current;
    const tile = el?.querySelector("li");
    if (el && tile) el.scrollBy({ left: direction * (tile.getBoundingClientRect().width + 16), behavior: "smooth" });
  };
  const empty = !reels.length;

  return (
    <section className="reels" aria-labelledby="reels-title">
      <div className="reels__layout">
        <div className="reels__intro">
          <h2 id="reels-title">{title}</h2>
          <p>Watch each candle up close, then shop what you see.</p>
          <div className="reels__tools">
            <span className="reels__arrows">
              <button type="button" aria-label="Previous videos" disabled={edge.start} onClick={() => step(-1)}>
                <Icon name="left" />
              </button>
              <button type="button" aria-label="Next videos" disabled={edge.end} onClick={() => step(1)}>
                <Icon name="right" />
              </button>
            </span>
            {instagram && (
              <a href={instagram} className="btn btn--line btn--small" rel="noopener noreferrer" target="_blank">
                Follow on Instagram <Icon name="arrow" size={16} />
              </a>
            )}
          </div>
        </div>

        <ul ref={row} className="reels__row">
          {empty
            ? standIns.map((p) => (
                <li key={p.slug} className="reel reel--standin">
                  <span className="reel__play">
                    <Picture src={p.image} alt="" sizes="300px" />
                    <PlayMark />
                    <span className="reel__title">
                      <Text>[Product video to be added]</Text>
                    </span>
                  </span>
                  <ProductChip product={p} />
                </li>
              ))
            : reels.map((r) => <Tile key={r.slug} reel={r} onOpen={() => setOpen(r)} />)}
        </ul>
      </div>

      <dialog
        ref={dialog}
        className="reel-view"
        aria-label={open ? `Video: ${open.title || open.product?.name || "Candle Craftsman"}` : "Video"}
        onClose={() => {
          setOpen(null);
          lockScroll(false);
        }}
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        {open && (
          <div className="reel-view__panel">
            <button type="button" className="iconbtn reel-view__close" aria-label="Close video" onClick={close}>
              <Icon name="close" />
            </button>
            <video key={open.slug} src={open.video} poster={open.poster || undefined} controls autoPlay playsInline loop />
            {open.title && <p className="reel-view__title">{open.title}</p>}
            {open.product && <ProductChip product={open.product} onNavigate={close} />}
          </div>
        )}
      </dialog>
    </section>
  );
}
