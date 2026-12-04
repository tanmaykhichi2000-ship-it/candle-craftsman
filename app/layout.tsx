import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Instrument_Sans } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import "./globals.css";
import "@/styles/common.css";

// Two typefaces only: Cormorant for headings, Instrument Sans for everything people read and click.
const display = Cormorant_Garamond({ weight: ["400", "500"], subsets: ["latin", "latin-ext"], variable: "--f-display" });
const sans = Instrument_Sans({ subsets: ["latin", "latin-ext"], variable: "--f-sans" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Candle Craftsman — Handmade soy wax candles", template: "%s — Candle Craftsman" },
  description: "Handmade vegan soy wax candles and premium scented candles. A little flame. A lasting feeling.",
  openGraph: { siteName: "Candle Craftsman", type: "website", locale: "en_IN" },
};

export const viewport: Viewport = { themeColor: "#faf6ef", colorScheme: "light" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${display.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
