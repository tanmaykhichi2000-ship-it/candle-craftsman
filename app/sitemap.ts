import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { readAll } from "@/lib/server/data";
import { absolute } from "@/lib/site";
import type { Collection, Page, Post, Product } from "@/lib/types";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const paths = [
    "/",
    "/shop",
    "/collections",
    "/fragrance-guide",
    "/journal",
    "/contact",
    ...readAll<Page>("page").map((p) => `/${p.slug}`),
    ...readAll<Collection>("collection").map((c) => `/collections/${c.slug}`),
    // demo products are left out until they are replaced by real ones
    ...readAll<Product>("product").filter((p) => p.published && !p.demo).map((p) => `/products/${p.slug}`),
    ...readAll<Post>("post").filter((p) => p.published).map((p) => `/journal/${p.slug}`),
  ];
  return paths.map((path) => ({ url: absolute(path) }));
}
