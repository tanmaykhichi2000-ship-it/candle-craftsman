import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Crumbs from "@/components/Crumbs";
import Listing from "@/components/Listing";
import PageIntro from "@/components/PageIntro";
import Picture from "@/components/Picture";
import { getCollections } from "@/lib/server/data";

async function find(slug: string) {
  const collections = await getCollections();
  return { collection: collections.find((c) => c.slug === slug), collections };
}

export async function generateMetadata({ params }: PageProps<"/collections/[slug]">): Promise<Metadata> {
  const { collection } = await find((await params).slug);
  if (!collection) return {};
  return {
    title: collection.seoTitle || collection.name,
    description: collection.seoDescription || collection.intro,
    alternates: { canonical: `/collections/${collection.slug}` },
  };
}

export default async function CollectionPage({ params }: PageProps<"/collections/[slug]">) {
  const { slug } = await params;
  const { collection, collections } = await find(slug);
  if (!collection) notFound();
  return (
    <>
      <Crumbs
        trail={[
          ["/collections", "Collections"],
          [`/collections/${slug}`, collection.name],
        ]}
      />
      <div className="wrap">
        <Picture src={collection.image} alt={`${collection.name} collection`} sizes="100vw" className="banner" preload />
      </div>
      <PageIntro title={collection.name} intro={collection.intro} />
      <Listing key={slug} scope={slug} />
      <nav className="wrap related-links" aria-label="Other collections">
        <h2>Explore other collections</h2>
        <ul>
          {slug === "luxury-gifting" ? (
            <li>
              <Link href="/gifting">Gifting for occasions and corporate orders</Link>
            </li>
          ) : (
            <li>
              <Link href="/fragrance-guide">Fragrance guide</Link>
            </li>
          )}
          {collections
            .filter((c) => c.slug !== slug)
            .map((c) => (
              <li key={c.slug}>
                <Link href={`/collections/${c.slug}`}>{c.name}</Link>
              </li>
            ))}
        </ul>
      </nav>
    </>
  );
}
