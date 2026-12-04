"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { lockScroll } from "@/lib/scroll";
import { store, useStore } from "@/lib/store";
import BuyControls, { WishButton } from "./BuyControls";
import { useCatalog } from "./CatalogProvider";
import Icon from "./Icons";
import { Cover } from "./ProductCard";
import Text from "./Text";

export default function QuickView() {
  const { quick } = useStore();
  const { products } = useCatalog();
  const product = products.find((p) => p.slug === quick);
  const ref = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  useEffect(() => store.quickView(null), [pathname]);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (product && !el.open) el.showModal();
    else if (!product && el.open) el.close();
    if (product) lockScroll(true);
    return () => lockScroll(false);
  }, [product]);

  const close = () => store.quickView(null);
  return (
    <dialog ref={ref} className="quick" aria-label={product ? `Quick view: ${product.name}` : "Quick view"} onClose={close} onClick={(e) => e.target === e.currentTarget && close()}>
      {product && (
        <div className="quick__panel" key={product.slug}>
          <button type="button" className="iconbtn quick__close" aria-label="Close quick view" onClick={close}>
            <Icon name="close" />
          </button>
          <div className="quick__media">
            <Cover product={product} sizes="(max-width: 760px) 100vw, 440px" />
          </div>
          <div className="quick__body">
            <h2>{product.name}</h2>
            <p className="muted">
              <Text>{product.description}</Text>
            </p>
            <BuyControls product={product} />
            <div className="quick__more">
              <Link href={`/products/${product.slug}`} className="textlink" onClick={close}>
                View full details
              </Link>
              <WishButton slug={product.slug} name={product.name} className="wish wish--boxed" />
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
