import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import Crumbs from "@/components/Crumbs";
import PageIntro from "@/components/PageIntro";
import Text from "@/components/Text";
import { getSettings } from "@/lib/server/data";
import "@/styles/pages.css";

export const metadata: Metadata = {
  title: "Contact",
  description: "Write to Candle Craftsman about orders, gifting and bulk enquiries.",
  alternates: { canonical: "/contact" },
};

export default async function Contact({ searchParams }: PageProps<"/contact">) {
  const { subject } = await searchParams;
  const settings = await getSettings();
  return (
    <>
      <Crumbs trail={[["/contact", "Contact"]]} />
      <PageIntro title="Get in touch" intro="Questions about an order, a fragrance or a gift? Write to us." />
      <div className="wrap contact">
        <ContactForm subject={typeof subject === "string" ? subject.slice(0, 120) : ""} />
        <dl className="contact__details">
          {[
            ["Email", settings.email],
            ["Phone", settings.phone],
            ["Address", settings.address],
          ].map(([term, value]) => (
            <div key={term}>
              <dt className="eyebrow">{term}</dt>
              <dd>
                <Text>{value || "[To be added]"}</Text>
              </dd>
            </div>
          ))}
          <div>
            <dt className="eyebrow">Quick answers</dt>
            <dd>
              <Link href="/faq" className="textlink">
                Read the FAQ
              </Link>
            </dd>
          </div>
        </dl>
      </div>
    </>
  );
}
