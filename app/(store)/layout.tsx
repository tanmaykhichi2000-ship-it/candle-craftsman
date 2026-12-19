import CartDrawer from "@/components/CartDrawer";
import { CatalogProvider } from "@/components/CatalogProvider";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import QuickView from "@/components/QuickView";
import { getCatalog } from "@/lib/server/data";
import { absolute } from "@/lib/site";

export default async function StoreLayout({ children }: { children: React.ReactNode }) {
  const catalog = await getCatalog();
  const { settings } = catalog;
  const social = [settings.instagram, settings.facebook, settings.pinterest, settings.youtube].filter(Boolean);
  return (
    <CatalogProvider catalog={catalog}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Candle Craftsman",
          url: absolute("/"),
          slogan: settings.tagline,
          logo: absolute(settings.logo || "/brand/logo-square.png"),
          ...(settings.email && !settings.email.startsWith("[") && { email: settings.email }),
          ...(social.length && { sameAs: social }),
        }}
      />
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer settings={settings} collections={catalog.collections} />
      <CartDrawer />
      <QuickView />
    </CatalogProvider>
  );
}
