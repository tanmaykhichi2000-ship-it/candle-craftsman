"use client";

import { useEffect, useState } from "react";
import { quoteCart } from "@/app/actions";
import { useStore } from "@/lib/store";
import type { Quote } from "@/lib/types";

/** Asks the server to price the cart; `quote` is null until the first answer. */
export function useQuote(active = true) {
  const { lines, coupon, ready } = useStore();
  const key = JSON.stringify([lines, coupon]);
  const [result, setResult] = useState<{ key: string; quote: Quote } | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!active || !ready) return;
    let stale = false;
    const [wanted, code] = JSON.parse(key);
    quoteCart(wanted, code).then(
      (quote) => {
        if (stale) return;
        setResult({ key, quote });
        setFailed(false);
      },
      () => !stale && setFailed(true),
    );
    return () => void (stale = true);
  }, [key, active, ready]);

  return { quote: result?.quote ?? null, updating: result?.key !== key, failed, ready };
}
