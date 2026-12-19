import "server-only";
import { readAll } from "./data";

/* Describes every editable document, so one list page and one form can manage them all. */
export type Field = {
  name: string;
  label: string;
  type: "text" | "textarea" | "number" | "bool" | "select" | "multi" | "image" | "images" | "video" | "variants" | "sections" | "date";
  help?: string;
  options?: () => [string, string][];
};
export type Kind = { label: string; singular: string; title: string; fields: Field[]; single?: string };

const choose = (kind: string) => () => readAll<{ slug: string; name: string }>(kind).map((d) => [d.slug, d.name] as [string, string]);
const f = (name: string, label: string, type: Field["type"] = "text", extra: Partial<Field> = {}): Field => ({ name, label, type, ...extra });
const seo = [f("seoTitle", "Search engine title"), f("seoDescription", "Search engine description", "textarea")];
const slug = f("slug", "Web address", "text", { help: "Lowercase letters, numbers and hyphens. Set once when creating." });
const IMAGE_HELP = "Upload a file, or enter an address such as /images/name.jpg.";

export const KINDS: Record<string, Kind> = {
  product: {
    label: "Products",
    singular: "product",
    title: "name",
    fields: [
      f("name", "Name"),
      slug,
      f("published", "Visible in the store", "bool"),
      f("demo", "Demo entry (shows a Demo tag)", "bool"),
      f("short", "Short fragrance description"),
      f("description", "Description", "textarea"),
      f("variants", "Sizes, prices and stock", "variants", { help: "One per line: Label | price in ₹ | stock" }),
      f("images", "Photographs", "images", { help: "One address per line; the first is the main photograph." }),
      f("includes", "Gift set contents", "multi", { options: choose("product") }),
      f("collections", "Collections", "multi", { options: choose("collection") }),
      f("fragrances", "Fragrance filters", "multi", { options: choose("fragrance") }),
      f("notesTop", "Top notes"),
      f("notesHeart", "Heart notes"),
      f("notesBase", "Base notes"),
      f("wax", "Wax and ingredients", "textarea"),
      f("weight", "Weight"),
      f("dimensions", "Dimensions"),
      f("burnTime", "Burn time"),
      f("wick", "Wick"),
      f("care", "Care instructions", "textarea"),
      f("packaging", "Packaging", "textarea"),
      f("featured", "Featured", "bool"),
      f("bestseller", "Bestseller", "bool"),
      f("isNew", "New", "bool"),
      ...seo,
    ],
  },
  reel: {
    label: "Videos & reels",
    singular: "video",
    title: "title",
    fields: [
      f("title", "Caption", "text", { help: "A few words shown on the video, such as the candle's name." }),
      slug,
      f("published", "Show on the homepage", "bool"),
      f("video", "Video", "video", { help: "Upload an MP4 or WebM file up to 60 MB, filmed upright (9:16) and ideally under 30 seconds. Or enter an address ending in .mp4." }),
      f("poster", "Cover image", "image", { help: "Optional. Shown before the video starts playing." }),
      f("product", "Product in the video", "select", { options: () => [["", "None"], ...choose("product")()] }),
    ],
  },
  collection: { label: "Collections", singular: "collection", title: "name", fields: [f("name", "Name"), slug, f("intro", "Introduction", "textarea"), f("image", "Banner image", "image", { help: IMAGE_HELP }), ...seo] },
  fragrance: { label: "Fragrance filters", singular: "fragrance family", title: "name", fields: [f("name", "Name"), slug, f("intro", "Description", "textarea"), f("notes", "Notes", "textarea"), f("image", "Image", "image", { help: IMAGE_HELP })] },
  page: {
    label: "Pages",
    singular: "page",
    title: "title",
    fields: [f("title", "Title"), slug, f("intro", "Introduction", "textarea"), f("image", "Image", "image", { help: IMAGE_HELP }), f("sections", "Sections", "sections", { help: "Start each section with ## Heading, then its text. {email}, {phone}, {address} and {shipping rates} are filled in from Store settings." }), f("seoDescription", "Search engine description", "textarea")],
  },
  post: {
    label: "Journal",
    singular: "article",
    title: "title",
    fields: [f("title", "Title"), slug, f("published", "Published", "bool"), f("date", "Date", "date"), f("excerpt", "Excerpt", "textarea"), f("image", "Image", "image", { help: IMAGE_HELP }), f("body", "Article", "textarea", { help: "Leave a blank line between paragraphs." })],
  },
  coupon: {
    label: "Coupons",
    singular: "coupon",
    title: "slug",
    fields: [f("slug", "Code"), f("type", "Type", "select", { options: () => [["percent", "Percent off"], ["fixed", "Rupees off"]] }), f("value", "Value", "number"), f("minimum", "Minimum subtotal (₹)", "number"), f("active", "Active", "bool")],
  },
  home: {
    label: "Homepage",
    singular: "homepage",
    title: "slug",
    single: "home",
    fields: [
      f("heroTitle", "Hero headline"),
      f("heroText", "Hero text", "textarea"),
      f("heroImage", "Hero photograph", "image", { help: IMAGE_HELP }),
      f("introTitle", "Introduction heading"),
      f("introText", "Introduction text", "textarea"),
      f("introImage", "Introduction image", "image"),
      f("collectionsTitle", "Collections heading"),
      f("philosophyTitle", "Philosophy heading"),
      f("pillars", "Three pillars", "sections", { help: "Start each with ## Heading, then its text." }),
      f("fragranceTitle", "Fragrance heading"),
      f("storyTitle", "Story heading"),
      f("storyText", "Story text", "textarea"),
      f("storyImage", "Story image", "image"),
      f("lifestyleTitle", "Lifestyle heading"),
      f("lifestyle", "Lifestyle pictures", "sections", { help: "## Room name, then the image address on the next line." }),
      f("reelsTitle", "Videos heading"),
      f("reviewsTitle", "Reviews heading"),
      f("newsletterTitle", "Newsletter heading"),
    ],
  },
  settings: {
    label: "Store settings",
    singular: "settings",
    title: "slug",
    single: "site",
    fields: [
      f("logo", "Logo", "image", { help: "Leave empty to use the Candle Craftsman logo. Upload a PNG only if you want to replace it." }),
      f("tagline", "Tagline"),
      f("announcement", "Announcement bar", "text", { help: "Leave empty to hide it." }),
      f("shippingFlat", "Flat shipping charge (₹)", "number"),
      f("freeShippingOver", "Free shipping over (₹)", "number"),
      f("email", "Contact email"),
      f("phone", "Phone"),
      f("address", "Address", "textarea"),
      f("instagram", "Instagram link"),
      f("facebook", "Facebook link"),
      f("pinterest", "Pinterest link"),
      f("youtube", "YouTube link"),
    ],
  },
};
