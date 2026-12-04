import type { MetadataRoute } from "next";
import { absolute, PREVIEW } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  // a preview full of demo content stays out of search results
  if (PREVIEW) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/cart", "/checkout", "/account", "/wishlist", "/order", "/brand"] },
    sitemap: absolute("/sitemap.xml"),
  };
}
