import Link from "next/link";
import { notFound } from "next/navigation";
import Crumbs from "@/components/Crumbs";
import Editorial from "@/components/Editorial";
import { getPage } from "@/lib/server/data";
import { pageMeta } from "@/lib/server/page-meta";

export const generateMetadata = () => pageMeta("our-craft");

export default async function OurCraft() {
  const page = await getPage("our-craft");
  if (!page) notFound();
  return (
    <>
      <Crumbs trail={[["/our-craft", page.title]]} />
      <Editorial page={page} />
      <div className="wrap pagecta cta-row">
        <Link href="/fragrance-guide" className="btn">
          Find your fragrance
        </Link>
        <Link href="/our-story" className="textlink">
          Read our story
        </Link>
      </div>
    </>
  );
}
