import type { Metadata } from "next";
import Crumbs from "@/components/Crumbs";
import PageIntro from "@/components/PageIntro";
import Wishlist from "@/components/Wishlist";

export const metadata: Metadata = { title: "Wishlist", robots: { index: false } };

export default function WishlistPage() {
  return (
    <>
      <Crumbs trail={[["/wishlist", "Wishlist"]]} />
      <PageIntro title="Wishlist" intro="Saved on this device." />
      <Wishlist />
    </>
  );
}
