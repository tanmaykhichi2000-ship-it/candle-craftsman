"use client";

import { useEffect, useState } from "react";

/**
 * On phones, once the product's own Add to Cart button has scrolled out of view, a slim bar keeps it in reach.
 * It presses the real button, so the size and quantity already chosen are used.
 */
export default function StickyBuy({ name, price, soldOut }: { name: string; price: string; soldOut: boolean }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const target = document.querySelector(".product__info .buy");
    if (!target) return;
    const watch = new IntersectionObserver(([entry]) => setShow(!entry.isIntersecting && entry.boundingClientRect.top < 0), { threshold: 0 });
    watch.observe(target);
    return () => watch.disconnect();
  }, []);

  const add = () => {
    const button = document.querySelector<HTMLButtonElement>(".product__info .buy__row .btn");
    if (button) button.click();
  };

  if (soldOut) return null;
  return (
    <div className="stickybuy" data-show={show || undefined} aria-hidden={!show}>
      <div className="stickybuy__text">
        <span>{name}</span>
        <span className="muted">{price}</span>
      </div>
      <button type="button" className="btn" tabIndex={show ? 0 : -1} onClick={add}>
        Add to Cart
      </button>
    </div>
  );
}
