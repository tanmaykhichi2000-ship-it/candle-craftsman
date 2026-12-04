import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Crumbs from "@/components/Crumbs";
import JsonLd from "@/components/JsonLd";
import Picture from "@/components/Picture";
import { Paragraphs } from "@/components/Text";
import { formatDate } from "@/lib/format";
import { getPosts } from "@/lib/server/data";
import { absolute } from "@/lib/site";
import "@/styles/pages.css";

export async function generateMetadata({ params }: PageProps<"/journal/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = (await getPosts()).find((p) => p.slug === slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt, alternates: { canonical: `/journal/${slug}` }, openGraph: { type: "article", images: post.image ? [post.image] : [] } };
}

export default async function Article({ params }: PageProps<"/journal/[slug]">) {
  const { slug } = await params;
  const posts = await getPosts();
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();
  const more = posts.filter((p) => p.slug !== slug).slice(0, 3);
  return (
    <>
      <Crumbs
        trail={[
          ["/journal", "Journal"],
          [`/journal/${slug}`, post.title],
        ]}
      />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BlogPosting", headline: post.title, datePublished: post.date, ...(post.image && { image: absolute(post.image) }) }} />
      <article className="wrap narrow article">
        <header>
          <p className="muted">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
          </p>
          <h1>{post.title}</h1>
        </header>
        {post.image && <Picture src={post.image} alt="" sizes="(max-width: 800px) 100vw, 760px" ratio="3 / 2" preload />}
        <div className="prose">
          <Paragraphs text={post.body} />
        </div>
      </article>
      <div className="wrap cta-row article__next">
        <Link href="/fragrance-guide" className="btn">
          Find your fragrance
        </Link>
        <Link href="/shop" className="textlink">
          Shop all candles
        </Link>
      </div>
      {more.length > 0 && (
        <nav className="wrap related-links" aria-label="More articles">
          <h2>Keep reading</h2>
          <ul>
            {more.map((p) => (
              <li key={p.slug}>
                <Link href={`/journal/${p.slug}`}>{p.title}</Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  );
}
