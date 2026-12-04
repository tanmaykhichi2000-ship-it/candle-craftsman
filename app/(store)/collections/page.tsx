import type { Metadata } from "next";
import CollectionGrid from "@/components/CollectionGrid";
import Crumbs from "@/components/Crumbs";
import PageIntro from "@/components/PageIntro";
import { getCollections } from "@/lib/server/data";

export const metadata: Metadata = {
  title: "Collections",
  description: "Find your signature fragrance across the Candle Craftsman collections.",
  alternates: { canonical: "/collections" },
};

export default async function Collections() {
  const collections = await getCollections();
  return (
    <>
      <Crumbs trail={[["/collections", "Collections"]]} />
      <PageIntro title="Find Your Signature Fragrance." />
      <div className="mosaic-page">
        <CollectionGrid collections={collections} heading="h2" />
      </div>
    </>
  );
}
