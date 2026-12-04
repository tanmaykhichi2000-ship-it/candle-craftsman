import Link from "next/link";
import type { Collection, Settings } from "@/lib/types";
import Brand from "./Brand";
import Newsletter from "./Newsletter";
import "@/styles/footer.css";

const links = (list: [string, string][]) => (
  <ul>
    {list.map(([href, label]) => (
      <li key={href}>
        <Link href={href}>{label}</Link>
      </li>
    ))}
  </ul>
);

const SOCIAL = { instagram: "Instagram", facebook: "Facebook", pinterest: "Pinterest", youtube: "YouTube" } as const;

export default function Footer({ settings, collections }: { settings: Settings; collections: Collection[] }) {
  const social = (["instagram", "facebook", "pinterest", "youtube"] as const).map((key) => ({ key, url: settings[key] }));
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <div className="footer__brand">
          <Brand logo={settings.logo} />
          <p>{settings.tagline}</p>
          <p className="footer__label">Stay in touch</p>
          <Newsletter id="footer-email" />
        </div>
        <nav aria-label="Shop">
          <h2>Shop</h2>
          {links([["/shop", "Shop all"], ...collections.map((c) => [`/collections/${c.slug}`, c.name] as [string, string])])}
        </nav>
        <nav aria-label="About">
          <h2>About</h2>
          {links([
            ["/our-story", "Our Story"],
            ["/our-craft", "Our Craft"],
            ["/fragrance-guide", "Fragrance Guide"],
            ["/gifting", "Gifting"],
            ["/journal", "Journal"],
          ])}
        </nav>
        <nav aria-label="Support">
          <h2>Support</h2>
          {links([
            ["/contact", "Contact"],
            ["/faq", "FAQ"],
            ["/account", "My Account"],
            ["/wishlist", "Wishlist"],
          ])}
        </nav>
        <nav aria-label="Policies">
          <h2>Policies</h2>
          {links([
            ["/shipping", "Shipping"],
            ["/returns", "Returns"],
            ["/privacy", "Privacy"],
            ["/terms", "Terms"],
          ])}
        </nav>
      </div>
      <p className="wrap footer__word" aria-hidden="true">
        Candle Craftsman
      </p>
      <div className="wrap footer__base">
        <p>© {new Date().getFullYear()} Candle Craftsman</p>
        <ul>
          {social.map(({ key, url }) => (
            <li key={key}>
              {url ? (
                <a href={url} rel="noopener noreferrer" target="_blank">
                  {SOCIAL[key]}
                </a>
              ) : (
                <span title="Link to be added">{SOCIAL[key]}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
