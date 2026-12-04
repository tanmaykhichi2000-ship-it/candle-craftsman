import type { Metadata } from "next";
import CartPage from "@/components/CartPage";
import Crumbs from "@/components/Crumbs";
import PageIntro from "@/components/PageIntro";
import "@/styles/bag.css";
import "@/styles/shop.css";

export const metadata: Metadata = { title: "Cart", robots: { index: false } };

export default function Cart() {
  return (
    <>
      <Crumbs trail={[["/cart", "Cart"]]} />
      <PageIntro title="Your cart" />
      <CartPage />
    </>
  );
}
