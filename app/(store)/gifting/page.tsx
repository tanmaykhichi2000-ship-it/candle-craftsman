import Link from "next/link";
import { notFound } from "next/navigation";
import Crumbs from "@/components/Crumbs";
import PageIntro from "@/components/PageIntro";
import Picture from "@/components/Picture";
import { ProductGrid } from "@/components/ProductCard";
import Text from "@/components/Text";
import { getPage, getProducts } from "@/lib/server/data";
import { pageMeta } from "@/lib/server/page-meta";
import "@/styles/pages.css";

export const generateMetadata = () => pageMeta("gifting");

export default async function Gifting() {
  const [page, products] = await Promise.all([getPage("gifting"), getProducts()]);
  if (!page) notFound();
  const gifts = products.filter((p) => p.collections.includes("luxury-gifting"));
  return (
    <>
      <Crumbs trail={[["/gifting", "Gifting"]]} />
      <PageIntro title={page.title} intro={page.intro} />
      {page.image && (
        <div className="wrap">
          <Picture src={page.image} alt="A wrapped gift in soft light" sizes="100vw" className="banner" preload />
        </div>
      )}
      <ul className="wrap occasions">
        {page.sections.map((s) => (
          <li key={s.heading}>
            <h2>{s.heading}</h2>
            <p>
              <Text>{s.body}</Text>
            </p>
          </li>
        ))}
      </ul>
      <p className="wrap pagecta">
        <Link href="/contact?subject=Corporate or bulk gifting" className="btn">
          Enquire about bulk gifting
        </Link>
      </p>
      {gifts.length > 0 && (
        <section className="section section--cream">
          <div className="wrap">
            <div className="section__head">
              <h2>Gift Sets</h2>
            </div>
            <ProductGrid products={gifts} />
          </div>
        </section>
      )}
    </>
  );
}
