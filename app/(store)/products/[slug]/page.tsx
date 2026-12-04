import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BuyControls from "@/components/BuyControls";
import Crumbs from "@/components/Crumbs";
import Gallery from "@/components/Gallery";
import JsonLd from "@/components/JsonLd";
import { ProductGrid } from "@/components/ProductCard";
import ReviewForm from "@/components/ReviewForm";
import StickyBuy from "@/components/StickyBuy";
import Text, { Paragraphs } from "@/components/Text";
import { coverImages, formatDate, fromPrice, inr, inStock, related } from "@/lib/format";
import { getCustomer } from "@/lib/server/auth";
import { getCatalog, getFragrances, getPage, getPosts, getProduct, getReviews } from "@/lib/server/data";
import { absolute } from "@/lib/site";
import "@/styles/product.css";

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const product = await getProduct((await params).slug);
  if (!product) return {};
  const families = (await getFragrances()).filter((f) => product.fragrances.includes(f.slug)).map((f) => f.name.toLowerCase());
  const fallback = `${product.name}, a soy wax candle from Candle Craftsman${families.length ? ` in the ${families.join(" and ")} fragrance famil${families.length > 1 ? "ies" : "y"}` : ""}. From ${inr(fromPrice(product))}.`;
  return {
    title: product.seoTitle || product.name,
    description: product.seoDescription || product.short || fallback,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: product.images[0] ? { images: [product.images[0]] } : undefined,
  };
}

const MISSING = "[To be confirmed]";

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();
  const [catalog, reviews, faq, customer, posts] = await Promise.all([getCatalog(), getReviews(slug), getPage("faq"), getCustomer(), getPosts()]);
  const careArticle = posts.find((p) => p.slug === "looking-after-your-candle");
  // gift sets that contain this candle, for anyone buying it as a present
  const inSets = catalog.products.filter((p) => p.includes.includes(slug));
  const { shippingFlat, freeShippingOver } = catalog.settings;
  const collections = catalog.collections.filter((c) => product.collections.includes(c.slug));
  const fragrances = catalog.fragrances.filter((f) => product.fragrances.includes(f.slug));
  const included = catalog.products.filter((p) => product.includes.includes(p.slug));
  const average = reviews.length ? reviews.reduce((n, r) => n + r.rating, 0) / reviews.length : 0;
  const crumb = collections[0];

  const notes = [
    ["Top notes", product.notesTop],
    ["Heart notes", product.notesHeart],
    ["Base notes", product.notesBase],
  ];
  const details = [
    ["Wax & ingredients", product.wax],
    ["Weight", product.weight],
    ["Dimensions", product.dimensions],
    ["Burn time", product.burnTime],
    ["Wick", product.wick],
  ];

  return (
    <>
      <Crumbs
        trail={[
          ["/shop", "Shop"],
          ...(crumb ? [[`/collections/${crumb.slug}`, crumb.name] as [string, string]] : []),
          [`/products/${slug}`, product.name],
        ]}
      />
      {/* Demo entries are never described to search engines as real products. */}
      {!product.demo && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Product",
            name: product.name,
            description: product.description,
            image: coverImages(product, catalog.products).map(absolute),
            brand: { "@type": "Brand", name: "Candle Craftsman" },
            offers: product.variants.map((v) => ({
              "@type": "Offer",
              sku: `${product.slug}-${v.id}`,
              name: v.label,
              price: v.price,
              priceCurrency: "INR",
              availability: `https://schema.org/${v.stock > 0 ? "InStock" : "OutOfStock"}`,
              url: absolute(`/products/${product.slug}`),
            })),
            ...(reviews.length && { aggregateRating: { "@type": "AggregateRating", ratingValue: average.toFixed(1), reviewCount: reviews.length } }),
          }}
        />
      )}

      <div className="wrap product">
        <Gallery key={slug} product={product} />
        <div className="product__info">
          <h1>{product.name}</h1>
          {product.demo && <p className="eyebrow">Demo product</p>}
          {product.short && (
            <p className="product__short">
              <Text>{product.short}</Text>
            </p>
          )}
          {fragrances.length > 0 && (
            <p className="product__families">
              <span className="muted">Fragrance: </span>
              {fragrances.map((f, i) => (
                <span key={f.slug}>
                  {i > 0 && ", "}
                  <Link href={`/fragrance-guide#${f.slug}`}>{f.name}</Link>
                </span>
              ))}
            </p>
          )}
          {collections.length > 0 && (
            <p className="product__families">
              <span className="muted">Collection: </span>
              {collections.map((c, i) => (
                <span key={c.slug}>
                  {i > 0 && ", "}
                  <Link href={`/collections/${c.slug}`}>{c.name}</Link>
                </span>
              ))}
            </p>
          )}
          <BuyControls key={slug} product={product} full />
          {!inStock(product) && <p className="note">This candle is currently sold out.</p>}
          {/* what a buyer checks before committing, taken from the store's own settings */}
          <ul className="product__assure">
            <li>
              {freeShippingOver > 0 ? `Free shipping on orders over ${inr(freeShippingOver)}` : "Shipping"}
              {shippingFlat > 0 && freeShippingOver > 0 && <span className="muted">, otherwise {inr(shippingFlat)}</span>}
              {" · "}
              <Link href="/shipping">Delivery details</Link>
            </li>
            <li>
              <Link href="/returns">Returns and refunds</Link>
            </li>
            <li>
              <Link href={`/contact?subject=${encodeURIComponent(`Question about ${product.name}`)}`}>Ask a question about this candle</Link>
            </li>
            {inSets.length > 0 && (
              <li>
                <span className="muted">Also in </span>
                {inSets.map((p, i) => (
                  <span key={p.slug}>
                    {i > 0 && ", "}
                    <Link href={`/products/${p.slug}`}>{p.name}</Link>
                  </span>
                ))}
              </li>
            )}
            {product.collections.includes("luxury-gifting") && (
              <li>
                <Link href="/gifting">Gifting for occasions and corporate orders</Link>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="wrap product__more">
        <section aria-labelledby="about">
          <h2 id="about">Description</h2>
          <div className="prose">
            <Paragraphs text={product.description} />
            {included.length > 0 && (
              <>
                <p>In this set:</p>
                <ul>
                  {included.map((p) => (
                    <li key={p.slug}>
                      <Link href={`/products/${p.slug}`}>{p.name}</Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </section>
        <section aria-labelledby="profile">
          <h2 id="profile">Fragrance profile</h2>
          <dl className="specs">
            {notes.map(([term, value]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>
                  <Text>{value || MISSING}</Text>
                </dd>
              </div>
            ))}
          </dl>
        </section>
        <section aria-labelledby="details">
          <h2 id="details">Details</h2>
          <dl className="specs">
            {details.map(([term, value]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>
                  <Text>{value || MISSING}</Text>
                </dd>
              </div>
            ))}
          </dl>
        </section>
        <section aria-labelledby="care">
          <h2 id="care">Care instructions</h2>
          <div className="prose">
            <Paragraphs text={product.care || MISSING} />
            {careArticle && (
              <p>
                More in our journal: <Link href={`/journal/${careArticle.slug}`}>{careArticle.title.toLowerCase()}</Link>.
              </p>
            )}
          </div>
        </section>
        <section aria-labelledby="packaging">
          <h2 id="packaging">Packaging</h2>
          <div className="prose">
            <Paragraphs text={product.packaging || MISSING} />
          </div>
        </section>
        <section aria-labelledby="reviews">
          <h2 id="reviews">Customer reviews</h2>
          <div className="reviews">
            {reviews.length ? (
              <>
                <p>
                  {average.toFixed(1)} out of 5 from {reviews.length} {reviews.length === 1 ? "review" : "reviews"}
                </p>
                <ul>
                  {reviews.map((r) => (
                    <li key={r.id}>
                      <p aria-label={`${r.rating} out of 5`} className="quotes__stars">
                        {"★".repeat(r.rating)}
                      </p>
                      {r.title && <h3>{r.title}</h3>}
                      <p>{r.body}</p>
                      <p className="muted">
                        {r.name} · {formatDate(r.createdAt)}
                      </p>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <p className="muted">No reviews yet.</p>
            )}
            <details className="accordion">
              <summary>Write a review</summary>
              <div>
                {customer ? (
                  <ReviewForm product={slug} />
                ) : (
                  <p>
                    <Link href="/account" className="textlink">
                      Sign in to write a review
                    </Link>
                  </p>
                )}
              </div>
            </details>
          </div>
        </section>
        {faq && (
          <section aria-labelledby="faqs">
            <h2 id="faqs">FAQs</h2>
            <div>
              {faq.sections.slice(0, 5).map((s) => (
                <details key={s.heading} className="accordion">
                  <summary>{s.heading}</summary>
                  <div>
                    <Paragraphs text={s.body} />
                  </div>
                </details>
              ))}
            </div>
          </section>
        )}
      </div>

      <section className="section section--cream">
        <div className="wrap">
          <div className="section__head">
            <h2>You may also like</h2>
          </div>
          <ProductGrid products={related(product, catalog.products)} />
        </div>
      </section>
      <StickyBuy name={product.name} price={`${product.variants.length > 1 ? "From " : ""}${inr(fromPrice(product))}`} soldOut={!inStock(product)} />
    </>
  );
}
