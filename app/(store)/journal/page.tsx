import type { Metadata } from "next";
import Link from "next/link";
import Crumbs from "@/components/Crumbs";
import PageIntro from "@/components/PageIntro";
import Picture from "@/components/Picture";
import { formatDate } from "@/lib/format";
import { getPosts } from "@/lib/server/data";
import "@/styles/pages.css";

export const metadata: Metadata = {
  title: "Journal",
  description: "Notes on fragrance, candle care and quiet rituals.",
  alternates: { canonical: "/journal" },
};

export default async function Journal() {
  const posts = await getPosts();
  return (
    <>
      <Crumbs trail={[["/journal", "Journal"]]} />
      <PageIntro title="Journal" intro="Notes on fragrance, candle care and quiet rituals." />
      {posts.length ? (
        <ul className="wrap posts">
          {posts.map((p, i) => (
            <li key={p.slug}>
              <Link href={`/journal/${p.slug}`}>
                <Picture src={p.image} alt="" sizes={i ? "(max-width: 800px) 100vw, 420px" : "(max-width: 800px) 100vw, 1300px"} preload={i === 0} />
                <p className="muted">{formatDate(p.date)}</p>
                <h2>{p.title}</h2>
                <p>{p.excerpt}</p>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="wrap pagecta muted">The first article is on its way.</p>
      )}
    </>
  );
}
