import type { Metadata } from "next";
import Link from "next/link";
import CollectionGrid from "@/components/CollectionGrid";
import Icon from "@/components/Icons";
import Newsletter from "@/components/Newsletter";
import Picture from "@/components/Picture";
import Reels, { type ReelItem, type ReelProduct } from "@/components/Reels";
import { ProductGrid } from "@/components/ProductCard";
import Text, { Paragraphs } from "@/components/Text";
import { fromPrice, inr } from "@/lib/format";
import { getCollections, getFragrances, getHome, getPosts, getProducts, getReels, getReviews, getSettings } from "@/lib/server/data";
import { PHOTOS, unsplash } from "@/lib/photos";
import "@/styles/home.css";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const SHOWN_FRAGRANCES = ["warm-comforting", "woody-earthy", "floral-delicate", "fresh-clean", "sweet-sensual"];

/** Five stars, filled to the rating; outlines only for a placeholder. */
function Stars({ rating }: { rating: number }) {
  return (
    <span className="stars" role="img" aria-label={rating ? `${rating} out of 5` : "Rating to be added"}>
      {[1, 2, 3, 4, 5].map((n) => (
        <svg key={n} viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" fill={n <= rating ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
        </svg>
      ))}
    </span>
  );
}

export default async function Home() {
  const [home, collections, fragrances, products, reviews, reels, settings, posts] = await Promise.all([getHome(), getCollections(), getFragrances(), getProducts(), getReviews(), getReels(), getSettings(), getPosts()]);
  const roomGuide = posts.find((p) => p.slug === "choosing-a-fragrance-for-each-room");
  const featured = products.filter((p) => p.featured).slice(0, 4);
  const card = (p: (typeof products)[number]): ReelProduct => ({ slug: p.slug, name: p.name, price: (p.variants.length > 1 ? "From " : "") + inr(fromPrice(p)), image: p.images[0] ?? "" });
  const videos: ReelItem[] = reels.map((r) => {
    const product = products.find((p) => p.slug === r.product);
    return { slug: r.slug, title: r.title, video: r.video, poster: r.poster, product: product ? card(product) : null };
  });
  // until videos are added, the row shows these products as marked stand-ins
  const standIns = (featured.length ? featured : products).filter((p) => p.images.length).slice(0, 4).map(card);
  const names = Object.fromEntries(products.map((p) => [p.slug, p.name]));
  // approved reviews, or clearly marked placeholders until there are some
  const quotes = reviews.length
    ? reviews.slice(0, 3).map((r) => ({ key: String(r.id), rating: r.rating, body: r.body, name: r.name, product: names[r.product] ?? "", placeholder: false }))
    : [1, 2, 3].map((n) => ({ key: `placeholder-${n}`, rating: 0, body: "[Customer review to be added once verified reviews are supplied.]", name: "[Customer name]", product: "", placeholder: true }));
  const families = SHOWN_FRAGRANCES.map((slug) => fragrances.find((f) => f.slug === slug)).filter((f) => f !== undefined);

  return (
    <>
      <section className="hero">
        <Picture src={home.heroImage} alt="Lit candles on a wooden table beside dried leaves" sizes="100vw" className="hero__media" preload />
        <div className="hero__copy wrap">
          <h1>
            {home.heroTitle.split(/(?<=[.!?])\s+/).map((sentence) => (
              <span key={sentence}>{sentence} </span>
            ))}
          </h1>
          <div className="hero__side">
            <p className="hero__text">{home.heroText}</p>
            <div className="hero__actions">
              <Link href="/shop" className="btn btn--light">
                Shop Collection
              </Link>
              <Link href="/our-story" className="btn btn--line">
                Discover Our Story
              </Link>
            </div>
          </div>
        </div>
        <ul className="hero__facts wrap">
          {home.pillars.map((p) => (
            <li key={p.heading}>{p.heading}</li>
          ))}
        </ul>
      </section>

      <section className="section intro wrap">
        <h2>{home.introTitle}</h2>
        <Picture src={home.introImage} alt="Soft natural linen in warm light" sizes="(max-width: 900px) 100vw, 480px" className="intro__media" />
        <div className="intro__copy">
          <Paragraphs text={home.introText} />
          <Link href="/our-craft" className="btn btn--line btn--small">
            Explore Our World <Icon name="arrow" size={16} />
          </Link>
        </div>
      </section>

      <section className="section section--cream">
        <div className="section__head wrap">
          <h2>{home.collectionsTitle}</h2>
        </div>
        <CollectionGrid collections={collections} />
      </section>

      {featured.length > 0 && (
        <section className="section wrap">
          <div className="section__head section__head--split">
            <h2>Featured candles</h2>
            <Link href="/shop" className="btn btn--line btn--small">
              Shop all <Icon name="arrow" size={16} />
            </Link>
          </div>
          <ProductGrid products={featured} />
        </section>
      )}

      <Reels title={home.reelsTitle || "See Them Glow."} reels={videos} standIns={standIns} instagram={settings.instagram} />

      <section className="section pillars wrap">
        <Picture src={unsplash(PHOTOS.pour)} alt="Wax being poured by hand" sizes="(max-width: 900px) 100vw, 560px" className="pillars__media" />
        <div>
          <h2>{home.philosophyTitle}</h2>
          <ul className="pillars__list">
            {home.pillars.map((p) => (
              <li key={p.heading}>
                <h3>{p.heading}</h3>
                <p>
                  <Text>{p.body}</Text>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* The five families as one index: pointing at a name brings its photograph forward. */}
      <section className="section section--cream">
        <div className="section__head section__head--split wrap">
          <h2>{home.fragranceTitle}</h2>
          <Link href="/fragrance-guide" className="btn btn--line btn--small">
            Fragrance guide <Icon name="arrow" size={16} />
          </Link>
        </div>
        <ul className="wrap scents">
          {families.map((f) => (
            <li key={f.slug}>
              <Link href={`/fragrance-guide#${f.slug}`}>
                <span className="scents__media">
                  <Picture src={f.image} alt="" sizes="(max-width: 900px) 96px, 560px" />
                  <span className="scents__label" aria-hidden="true">{f.name}</span>
                </span>
                <h3>{f.name}</h3>
                <span className="scents__intro">
                  <Text>{f.intro}</Text>
                </span>
                <span className="scents__arrow">
                  <Icon name="arrow" size={18} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="story">
        <Picture src={home.storyImage} alt="A candle wick being set by hand" sizes="(max-width: 900px) 100vw, 50vw" className="story__media" />
        <div className="story__copy">
          <h2>{home.storyTitle}</h2>
          <Paragraphs text={home.storyText} />
          <Link href="/our-story" className="btn btn--light">
            Know Our Story
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="section__head section__head--split wrap">
          <h2>{home.lifestyleTitle}</h2>
          {roomGuide && (
            <Link href={`/journal/${roomGuide.slug}`} className="btn btn--line btn--small">
              Choosing a fragrance for each room <Icon name="arrow" size={16} />
            </Link>
          )}
        </div>
        <ul className="wrap rooms">
          {home.lifestyle.map((room) => (
            <li key={room.heading}>
              {/gift/i.test(room.heading) ? (
                <Link href="/gifting" className="rooms__link">
                  <figure>
                    <Picture src={room.body} alt={room.heading} sizes="(max-width: 900px) 50vw, 540px" />
                    <figcaption>
                      {room.heading} <Icon name="arrow" size={16} />
                    </figcaption>
                  </figure>
                </Link>
              ) : (
                <figure>
                  <Picture src={room.body} alt={room.heading} sizes="(max-width: 900px) 50vw, 540px" />
                  <figcaption>{room.heading}</figcaption>
                </figure>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className="section reviews-home">
        <div className="wrap reviews-home__head">
          <div>
            <h2>{home.reviewsTitle}</h2>
            <p className="muted">Every review here comes from a customer who bought from us, and appears only after we have checked it.</p>
          </div>
          <Link href="/shop" className="btn btn--line btn--small">
            Shop the collection <Icon name="arrow" size={16} />
          </Link>
        </div>
        <ul className="wrap quotes">
          {quotes.map((q) => (
            <li key={q.key} className={q.placeholder ? "quotes__placeholder" : undefined}>
              <Stars rating={q.rating} />
              <blockquote>
                <Text>{q.body}</Text>
              </blockquote>
              <p className="quotes__by">
                <span>
                  <Text>{q.name}</Text>
                </span>
                {q.product && <span className="muted">{q.product}</span>}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--cream">
        <div className="wrap signup">
          <div>
            <h2>{home.newsletterTitle}</h2>
            <p className="muted">New fragrances and notes from the studio, now and then</p>
          </div>
          <Newsletter id="home-email" />
        </div>
      </section>
    </>
  );
}
