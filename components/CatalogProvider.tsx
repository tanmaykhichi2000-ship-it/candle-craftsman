"use client";

import { createContext, useContext } from "react";
import type { Catalog } from "@/lib/types";

const Context = createContext<Catalog | null>(null);

export function CatalogProvider({ catalog, children }: { catalog: Catalog; children: React.ReactNode }) {
  return <Context value={catalog}>{children}</Context>;
}

export function useCatalog() {
  const catalog = useContext(Context);
  if (!catalog) throw new Error("useCatalog needs a CatalogProvider");
  return catalog;
}
