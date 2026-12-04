import type { Metadata } from "next";
import Crumbs from "@/components/Crumbs";
import Listing from "@/components/Listing";
import PageIntro from "@/components/PageIntro";

export const metadata: Metadata = {
  title: "Shop all candles",
  description: "Browse every Candle Craftsman candle and gift set. Filter by collection, fragrance and price.",
  alternates: { canonical: "/shop" },
};

export default async function Shop({ searchParams }: PageProps<"/shop">) {
  const { q, fragrance, collection } = await searchParams;
  const query = typeof q === "string" ? q.slice(0, 80) : "";
  const list = (v: string | string[] | undefined) => (Array.isArray(v) ? v : v ? [v] : []).map((s) => s.slice(0, 60));
  const preset = { fragrances: list(fragrance), collections: list(collection) };
  return (
    <>
      <Crumbs trail={[["/shop", "Shop"]]} />
      <PageIntro title="Explore the World of Candle Craftsman." />
      <Listing key={[query, ...preset.fragrances, ...preset.collections].join("|")} initialQuery={query} preset={preset} />
    </>
  );
}
