import type { Metadata } from "next";
import Link from "next/link";
import Crumbs from "@/components/Crumbs";
import PageIntro from "@/components/PageIntro";
import Picture from "@/components/Picture";
import { ProductGrid } from "@/components/ProductCard";
import Text from "@/components/Text";
import { getFragrances, getPosts, getProducts } from "@/lib/server/data";
import "@/styles/pages.css";

export const metadata: Metadata = {
  title: "Fragrance Guide",
  description: "Warm, woody, floral, fresh, sweet or calming: find the fragrance family that suits your space.",
  alternates: { canonical: "/fragrance-guide" },
};

export default async function FragranceGuide() {
  const [fragrances, products, posts] = await Promise.all([getFragrances(), getProducts(), getPosts()]);
  const roomGuide = posts.find((p) => p.slug === "choosing-a-fragrance-for-each-room");
  return (
    <>
      <Crumbs trail={[["/fragrance-guide", "Fragrance Guide"]]} />
      <PageIntro title="Fragrance Guide" intro="Six families to help you choose by mood. Start with how you want a room to feel." />
      <nav className="wrap related-links related-links--top" aria-label="Fragrance families">
        <ul>
          {fragrances.map((f) => (
            <li key={f.slug}>
              <a href={`#${f.slug}`}>{f.name}</a>
            </li>
          ))}
        </ul>
      </nav>
      {fragrances.map((f) => {
        const matching = products.filter((p) => p.fragrances.includes(f.slug));
        return (
          <section key={f.slug} id={f.slug} className="wrap family">
            <div className="family__head">
              <Picture src={f.image} alt="" sizes="(max-width: 800px) 100vw, 440px" ratio="4 / 3" />
              <div>
                <h2>{f.name}</h2>
                <p>
                  <Text>{f.intro}</Text>
                </p>
                <h3 className="eyebrow">Notes</h3>
                <p>
                  <Text>{f.notes}</Text>
                </p>
                {matching.length > 0 && (
                  <Link href={`/shop?fragrance=${f.slug}`} className="textlink">
                    Shop {f.name.toLowerCase()} candles
                  </Link>
                )}
              </div>
            </div>
            {matching.length > 0 && <ProductGrid products={matching.slice(0, 4)} />}
          </section>
        );
      })}
      {roomGuide && (
        <p className="wrap pagecta">
          <Link href={`/journal/${roomGuide.slug}`} className="btn btn--line btn--small">
            {roomGuide.title}
          </Link>
        </p>
      )}
    </>
  );
}
