import Link from "next/link";
import { notFound } from "next/navigation";
import Crumbs from "@/components/Crumbs";
import Editorial from "@/components/Editorial";
import { getPage } from "@/lib/server/data";
import { pageMeta } from "@/lib/server/page-meta";

export const generateMetadata = () => pageMeta("our-story");

export default async function OurStory() {
  const page = await getPage("our-story");
  if (!page) notFound();
  return (
    <>
      <Crumbs trail={[["/our-story", page.title]]} />
      <Editorial page={page} />
      <div className="wrap pagecta cta-row">
        <Link href="/shop" className="btn">
          Shop the collection
        </Link>
        <Link href="/our-craft" className="textlink">
          See how our candles are made
        </Link>
      </div>
    </>
  );
}
