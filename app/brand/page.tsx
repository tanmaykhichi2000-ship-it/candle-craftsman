import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Mark, Wordmark } from "@/components/Logo";
import PrintButton from "@/components/PrintButton";
import "@/styles/brand.css";

export const metadata: Metadata = {
  title: "Brand guidelines",
  description: "The Candle Craftsman identity: logo, colour, type, imagery, voice and packaging.",
};

const TAGLINE = "A Little Flame. A Lasting Feeling.";

/* The store's colour tokens (app/globals.css). */
const COLOURS = [
  { name: "Warm Ivory", hex: "#FAF6EF", ink: "dark", use: "The main ground of the store." },
  { name: "Soft Cream", hex: "#F3ECE0", ink: "dark", use: "Alternating sections and notes." },
  { name: "Natural Beige", hex: "#E7DCCB", ink: "dark", use: "Image grounds and highlights." },
  { name: "Line", hex: "#E2D8C8", ink: "dark", use: "Hairlines and field borders." },
  { name: "Bronze", hex: "#876039", ink: "light", use: "The flame, counters and focus outlines." },
  { name: "Earthy Brown", hex: "#46301F", ink: "light", use: "Story panels and button hover." },
  { name: "Deep Black", hex: "#14100D", ink: "light", use: "Text, primary buttons, footer." },
  { name: "Muted Brown", hex: "#655849", ink: "light", use: "Secondary text." },
];

const CONTRAST = [
  ["Deep Black on Warm Ivory", "#14100D", "#FAF6EF"],
  ["Muted Brown on Warm Ivory", "#655849", "#FAF6EF"],
  ["Bronze on Warm Ivory", "#876039", "#FAF6EF"],
  ["Earthy Brown on Natural Beige", "#46301F", "#E7DCCB"],
  ["Warm Ivory on Earthy Brown", "#FAF6EF", "#46301F"],
  ["Light Bronze on Deep Black", "#C9A06E", "#14100D"],
] as const;

const PILLARS = [
  ["Handmade Craftsmanship", "Made by hand, with care for the details you see and the ones you don’t."],
  ["Vegan Soy Wax", "Soy wax candles with a vegan approach."],
  ["Distinctive Fragrances", "Thoughtfully selected scents that give a space its character."],
];

const VOICE = [
  ["Warm, never sugary", "“Make Space for Beautiful Moments.”", "“Indulge in pure bliss!”"],
  ["Unhurried", "“Find Your Signature Fragrance.”", "“Hurry! Grab yours now!!”"],
  ["Plain and useful", "“Trim the wick before lighting.”", "“Handle with love for magical results.”"],
  ["Only what is true", "“[Add verified burn times.]”", "Any figure or claim nobody has checked."],
];

const FAMILIES = [
  ["Warm & Comforting", "Soft, enveloping scents that make a room feel close and welcoming."],
  ["Woody & Earthy", "Grounded scents that recall timber, soil and the outdoors."],
  ["Floral & Delicate", "Light, petal-led scents with a gentle presence."],
  ["Fresh & Clean", "Crisp, airy scents that feel like an open window."],
  ["Sweet & Sensual", "Rounded, inviting scents for unhurried evenings."],
  ["Relaxing & Calming", "Quiet scents chosen for winding down."],
];

const COLLECTIONS = ["Signature", "Floral", "Woody & Earthy", "Warm & Comforting", "Fresh & Clean", "Luxury Gifting"];

function ratio(a: string, b: string) {
  const lum = (hex: string) => {
    const [r, g, bl] = [1, 3, 5].map((i) => {
      const v = parseInt(hex.slice(i, i + 2), 16) / 255;
      return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

function Sheet({
  no,
  title,
  tone = "ivory",
  children,
}: {
  no: string;
  title: string;
  tone?: "ivory" | "cream" | "brown" | "black";
  children: React.ReactNode;
}) {
  return (
    <section className={`sheet sheet--${tone}`} aria-labelledby={`s${no}`}>
      <header className="sheet__head">
        <span className="label">{no}</span>
        <h2 id={`s${no}`} className="label">
          {title}
        </h2>
        <span className="label">Candle Craftsman</span>
      </header>
      <div className="sheet__body">{children}</div>
    </section>
  );
}

/* eslint-disable @next/next/no-img-element -- vector brand files need no optimisation */
const Art = ({ name, alt, className }: { name: string; alt: string; className?: string }) => (
  <img src={`/brand/${name}.svg`} alt={alt} className={className} />
);

const Photo = ({ src, alt = "", sizes }: { src: string; alt?: string; sizes: string }) => (
  <Image loading="eager" src={src} alt={alt} fill sizes={sizes} />
);

export default function BrandPage() {
  return (
    <main className="book">
      <nav className="book__bar">
        <Link href="/" className="label">
          ← Back to the store
        </Link>
        <PrintButton />
      </nav>

      <section className="sheet sheet--cover">
        <div className="cover__copy">
          <div className="cover__lockup">
            <Mark className="cover__mark" />
            <Wordmark className="cover__word" />
            <span className="label">Demo logo</span>
          </div>
          <h1>
            A Little Flame. <em>A Lasting Feeling.</em>
          </h1>
          <p className="label">Brand guidelines · 2026</p>
        </div>
        <div className="cover__photo">
          <Photo src="/images/oudh.jpg" alt="A lit candle in warm light (demonstration photograph)" sizes="50vw" />
        </div>
      </section>

      <Sheet no="01" title="The idea" tone="cream">
        <div className="two">
          <p className="big">
            More Than <em>Just a Candle.</em>
          </p>
          <div className="stack">
            <p>A beautiful fragrance has the power to transform an ordinary moment into something memorable.</p>
            <p>
              At Candle Craftsman, we bring together handmade craftsmanship, soy wax and thoughtfully selected fragrances to
              create candles that complement your spaces and everyday rituals.
            </p>
          </div>
        </div>
        <ul className="three">
          {PILLARS.map(([name, body]) => (
            <li key={name} className="ruled">
              <h3>{name}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ul>
      </Sheet>

      <Sheet no="02" title="Voice" tone="brown">
        <div className="two">
          <div className="stack">
            {VOICE.map(([trait, yes, no]) => (
              <div key={trait} className="voice ruled">
                <h3>{trait}</h3>
                <p>
                  <span className="label">Say</span> {yes}
                </p>
                <p className="voice__no">
                  <span className="label">Avoid</span> {no}
                </p>
              </div>
            ))}
          </div>
          <p className="big big--small">
            Speak <em>softly.</em> Get the details right. Leave a marked gap rather than invent one.
          </p>
        </div>
      </Sheet>

      <Sheet no="03" title="The mark · demo">
        <div className="two">
          <figure className="grid-mark">
            <svg viewBox="0 0 100 94" aria-label="Construction of the demo mark">
              <g className="guides">
                <path d="M0 48H100M0 86H100M12 0V94M88 0V94M50 0V94" />
                <circle cx="50" cy="48" r="38" />
                <circle cx="50" cy="48" r="20.5" />
                <circle cx="50" cy="40.5" r="14.5" />
              </g>
              <path d="M53 8C53 20.5 64.5 27 64.5 40.5A14.5 14.5 0 0 1 35.5 40.5C35.5 27.5 49.5 22.5 53 8Z" fill="#876039" />
              <path d="M12 48H29.5C29.5 59.32 38.68 68.5 50 68.5S70.5 59.32 70.5 48H88C88 68.99 70.99 86 50 86S12 68.99 12 48Z" fill="#46301F" />
            </svg>
          </figure>
          <div className="stack">
            <p className="big big--small">
              A flame above an <em>open vessel.</em>
            </p>
            <p>
              <strong>This is a demonstration logo.</strong> It stands in until the original Candle Craftsman logo is
              supplied. The original is then used exactly as drawn: no redesign, distortion or recolouring.
            </p>
            <p>Keep clear space equal to the flame’s width on every side. Smallest size: 20 px on screen, 7 mm in print.</p>
          </div>
        </div>
      </Sheet>

      <Sheet no="04" title="Logo system · demo" tone="cream">
        <div className="logos">
          <figure className="logos__wide">
            <Art name="demo-logo-horizontal-on-light" alt="Horizontal demo logo on a light ground" />
            <figcaption className="label">Primary · horizontal</figcaption>
          </figure>
          <figure className="logos__black">
            <Art name="demo-logo-stacked-on-dark" alt="Stacked demo logo on a dark ground" />
            <figcaption className="label">Stacked</figcaption>
          </figure>
          <figure className="logos__brown">
            <Art name="demo-seal-on-dark" alt="Round demo seal" />
            <figcaption className="label">Seal</figcaption>
          </figure>
          <figure>
            <Art name="demo-mark-on-light" alt="Demo mark" />
            <figcaption className="label">Mark</figcaption>
          </figure>
          <figure className="logos__beige">
            <Art name="demo-logo-horizontal-mono-black" alt="One colour demo logo" />
            <figcaption className="label">One colour</figcaption>
          </figure>
        </div>
      </Sheet>

      <Sheet no="05" title="Logo care">
        <div className="donts">
          {[
            ["Do not stretch", "d-stretch"],
            ["Do not rotate", "d-rotate"],
            ["Do not recolour", "d-colour"],
            ["Do not add effects", "d-shadow"],
            ["Do not place on busy detail", "d-busy"],
            ["Do not crop", "d-crop"],
          ].map(([text, cls]) => (
            <figure key={cls}>
              <div className={cls}>
                <Art name="demo-logo-horizontal-on-light" alt="" />
              </div>
              <figcaption className="label">✕ {text}</figcaption>
            </figure>
          ))}
        </div>
        <p className="footnote">The same rules apply to the original logo once it replaces the demo.</p>
      </Sheet>

      <Sheet no="06" title="Colour">
        <ul className="swatches">
          {COLOURS.map((c) => (
            <li key={c.hex} style={{ background: c.hex }} data-ink={c.ink}>
              <h3>{c.name}</h3>
              <p className="label">{c.hex}</p>
              <p>{c.use}</p>
            </li>
          ))}
        </ul>
        <p className="footnote">Light Bronze #C9A06E is an accent for dark grounds only, as in the app icon.</p>
      </Sheet>

      <Sheet no="07" title="Colour balance and legibility" tone="cream">
        <div className="ratio" role="img" aria-label="Mostly ivory and cream, then beige and brown, with black for text and a little bronze">
          <span style={{ flex: 65, background: "#FAF6EF" }}>Ivory and cream</span>
          <span style={{ flex: 10, background: "#E7DCCB" }}>Beige</span>
          <span style={{ flex: 12, background: "#46301F", color: "#FAF6EF" }}>Brown</span>
          <span style={{ flex: 8, background: "#14100D", color: "#FAF6EF" }}>Black</span>
          <span style={{ flex: 5, background: "#876039" }} />
        </div>
        <p className="footnote">
          A guide, not a formula. Light grounds carry the page, black carries the reading and bronze stays small.
        </p>
        <ul className="contrast">
          {CONTRAST.map(([name, fg, bg]) => {
            const r = ratio(fg, bg);
            return (
              <li key={name} style={{ background: bg, color: fg }}>
                <span>{name}</span>
                <span className="label">
                  {r.toFixed(1)} : 1 · {r >= 7 ? "AAA" : r >= 4.5 ? "AA" : "Large text only"}
                </span>
              </li>
            );
          })}
        </ul>
      </Sheet>

      <Sheet no="08" title="Typography">
        <div>
          <div className="type__row">
            <span className="type__aa display">Aa</span>
            <div>
              <h3>Cormorant Garamond</h3>
              <p>Medium for headlines and product names. Upright only; colour a phrase for emphasis.</p>
            </div>
            <p className="type__sample display">
              Every Fragrance <em>Tells a Story.</em>
            </p>
          </div>
          <div className="type__row">
            <span className="type__aa">Aa</span>
            <div>
              <h3>Montserrat Regular</h3>
              <p>Body copy and forms, with generous line spacing.</p>
            </div>
            <p className="type__sample type__sample--sans">Thoughtfully Made. Beautifully Experienced.</p>
          </div>
          <div className="type__row">
            <span className="type__aa type__aa--semi">Aa</span>
            <div>
              <h3>Montserrat Semibold</h3>
              <p>Form labels, quantities and emphasis.</p>
            </div>
            <p className="type__sample type__sample--sans">
              <strong>Stay in touch</strong>
            </p>
          </div>
          <div className="type__row">
            <span className="type__aa type__aa--medium">Aa</span>
            <div>
              <h3>Montserrat Medium</h3>
              <p>Buttons and links, in sentence or title case. No spaced capitals.</p>
            </div>
            <div className="type__buttons">
              <span className="btn">Shop Collection</span>
              <span className="btn btn--line">Discover Our Story</span>
            </div>
          </div>
        </div>
      </Sheet>

      <Sheet no="09" title="Collections and fragrance families" tone="brown">
        <p className="big big--small">
          Every Fragrance <em>Tells a Story.</em>
        </p>
        <ul className="three">
          {FAMILIES.map(([name, intro]) => (
            <li key={name} className="ruled family">
              <h3>{name}</h3>
              <p>{intro}</p>
            </li>
          ))}
        </ul>
        <p className="label">Collections · {COLLECTIONS.join(" · ")}</p>
        <p className="footnote">Fragrance notes are added only once they are confirmed for each product.</p>
      </Sheet>

      <Sheet no="10" title="Photography" tone="cream">
        <div className="photo">
          {["/images/mogra.jpg", "/images/baarish.jpg", "/images/chandan.jpg"].map((src) => (
            <span key={src}>
              <Photo src={src} alt="Demonstration candle photograph" sizes="33vw" />
            </span>
          ))}
          <ul>
            <li className="ruled">Soft, directional light, like late sun through a window.</li>
            <li className="ruled">Natural materials and warm neutral surfaces.</li>
            <li className="ruled">One supporting object, never a pile. Leave room around the flame.</li>
            <li className="ruled">No heavy filters, white studio sweeps or other brands’ logos.</li>
            <li className="ruled">These are demonstration images. They do not show Candle Craftsman products.</li>
          </ul>
        </div>
      </Sheet>

      <Sheet no="11" title="Packaging · layout study">
        <div className="pack">
          <figure className="pack__box">
            <div className="box">
              <Art name="demo-logo-stacked-on-dark" alt="Box front with the demo logo" />
              <span className="label">[Product name]</span>
            </div>
            <figcaption className="label">Box · Earthy Brown</figcaption>
          </figure>
          <figure>
            <Art name="band-label-template" alt="Vessel band template with blank product details" className="pack__band" />
            <figcaption className="label">Vessel band · 140 × 40 mm</figcaption>
            <Art name="lid-sticker" alt="Round lid sticker with the demo seal" className="pack__lid" />
            <figcaption className="label">Lid sticker · 60 mm</figcaption>
          </figure>
          <figure className="pack__tag">
            <Art name="hang-tag-care" alt="Hang tag with care instructions awaiting confirmation" />
            <figcaption className="label">Care tag · 50 × 88 mm</figcaption>
          </figure>
        </div>
        <p className="footnote">
          Proposed sizes. Confirm the care text and add the legal declarations, safety symbols and warnings your products
          require before printing.
        </p>
      </Sheet>

      <Sheet no="12" title="In use" tone="black">
        <div className="use">
          <div className="post">
            <Photo src="/images/mogra.jpg" sizes="400px" />
            <p className="display">{TAGLINE}</p>
          </div>
          <div className="cards">
            <div className="bizcard bizcard--front">
              <Art name="demo-logo-stacked-on-light" alt="Card front with the demo logo" />
            </div>
            <div className="bizcard bizcard--back">
              <Mark />
              <p className="display">{TAGLINE}</p>
              <p className="label">[Contact email] · [Phone number]</p>
            </div>
          </div>
        </div>
      </Sheet>
    </main>
  );
}
