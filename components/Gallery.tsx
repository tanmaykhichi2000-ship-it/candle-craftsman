"use client";

import { useRef, useState } from "react";
import { coverImages } from "@/lib/format";
import { lockScroll } from "@/lib/scroll";
import type { Product } from "@/lib/types";
import { useCatalog } from "./CatalogProvider";
import Icon from "./Icons";
import Picture from "./Picture";

const MAIN = "(max-width: 900px) 100vw, 640px";

/** Main photograph with thumbnails, hover zoom, swipe, and a full-screen view. */
export default function Gallery({ product }: { product: Product }) {
  const { products } = useCatalog();
  // A gift set shows the candles inside it, then any photographs of its own.
  const images = product.images.length ? product.images : coverImages(product, products);
  const [index, setIndex] = useState(0);
  const [origin, setOrigin] = useState<string | null>(null);
  const touch = useRef(0);
  const full = useRef<HTMLDialogElement>(null);
  const count = images.length;
  const current = Math.min(index, count - 1);
  const go = (to: number) => setIndex((to + count) % count);
  const alt = (i: number) => `${product.name}, photograph ${i + 1} of ${count}`;

  if (!count) return <Picture src="" alt="" sizes={MAIN} className="gallery__stage" />;

  const swipe = {
    onTouchStart: (e: React.TouchEvent) => (touch.current = e.touches[0].clientX),
    onTouchEnd: (e: React.TouchEvent) => {
      const moved = e.changedTouches[0].clientX - touch.current;
      if (Math.abs(moved) > 44) go(current + (moved < 0 ? 1 : -1));
    },
  };

  return (
    <div className="gallery">
      <button
        type="button"
        className="gallery__stage"
        aria-label={`Enlarge ${alt(current)}`}
        data-zoom={origin !== null}
        style={{ "--origin": origin ?? "50% 50%" } as React.CSSProperties}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          const box = e.currentTarget.getBoundingClientRect();
          setOrigin(`${((e.clientX - box.left) / box.width) * 100}% ${((e.clientY - box.top) / box.height) * 100}%`);
        }}
        onPointerLeave={() => setOrigin(null)}
        onClick={() => {
          full.current?.showModal();
          lockScroll(true);
        }}
        {...swipe}
      >
        <Picture key={images[current]} src={images[current]} alt={alt(current)} sizes={MAIN} preload={current === 0} />
      </button>
      {count > 1 && (
        <div className="gallery__thumbs" role="group" aria-label="Choose a photograph">
          {images.map((src, i) => (
            <button key={src} type="button" aria-pressed={i === current} aria-label={alt(i)} onClick={() => go(i)}>
              <Picture src={src} alt="" sizes="96px" />
            </button>
          ))}
        </div>
      )}

      <dialog ref={full} className="lightbox" aria-label={`${product.name} photographs`} onClose={() => lockScroll(false)} onKeyDown={(e) => (e.key === "ArrowRight" ? go(current + 1) : e.key === "ArrowLeft" && go(current - 1))} {...swipe}>
        <Picture src={images[current]} alt={alt(current)} sizes="100vw" className="lightbox__shot" />
        <button type="button" className="iconbtn lightbox__close" aria-label="Close" onClick={() => full.current?.close()}>
          <Icon name="close" />
        </button>
        {count > 1 && (
          <>
            <button type="button" className="iconbtn lightbox__prev" aria-label="Previous photograph" onClick={() => go(current - 1)}>
              <Icon name="left" />
            </button>
            <button type="button" className="iconbtn lightbox__next" aria-label="Next photograph" onClick={() => go(current + 1)}>
              <Icon name="right" />
            </button>
          </>
        )}
      </dialog>
    </div>
  );
}
