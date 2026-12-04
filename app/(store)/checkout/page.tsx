import type { Metadata } from "next";
import Checkout from "@/components/Checkout";
import Crumbs from "@/components/Crumbs";
import PageIntro from "@/components/PageIntro";
import { getCustomer } from "@/lib/server/auth";
import "@/styles/shop.css";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default async function CheckoutPage() {
  const customer = await getCustomer();
  return (
    <>
      <Crumbs
        trail={[
          ["/cart", "Cart"],
          ["/checkout", "Checkout"],
        ]}
      />
      <PageIntro title="Checkout" />
      <Checkout email={customer?.email ?? ""} />
    </>
  );
}
