export type Variant = { id: string; label: string; price: number; stock: number };

export type Product = {
  slug: string;
  name: string;
  /** true while the entry is a stand-in; shows a "Demo" tag and hides structured data */
  demo: boolean;
  published: boolean;
  short: string;
  description: string;
  variants: Variant[];
  images: string[];
  /** gift sets: slugs of the products inside */
  includes: string[];
  collections: string[];
  fragrances: string[];
  notesTop: string;
  notesHeart: string;
  notesBase: string;
  wax: string;
  weight: string;
  dimensions: string;
  burnTime: string;
  wick: string;
  care: string;
  packaging: string;
  featured: boolean;
  bestseller: boolean;
  isNew: boolean;
  seoTitle: string;
  seoDescription: string;
};

export type Collection = { slug: string; name: string; intro: string; image: string; seoTitle: string; seoDescription: string };
export type Fragrance = { slug: string; name: string; intro: string; notes: string; image: string };
export type Section = { heading: string; body: string };
export type Page = { slug: string; title: string; intro: string; image: string; sections: Section[]; seoDescription: string };
export type Post = { slug: string; title: string; excerpt: string; image: string; date: string; body: string; published: boolean };
export type Coupon = { slug: string; type: "percent" | "fixed"; value: number; minimum: number; active: boolean };

export type Home = {
  slug: string;
  heroTitle: string;
  heroText: string;
  heroImage: string;
  introTitle: string;
  introText: string;
  introImage: string;
  collectionsTitle: string;
  philosophyTitle: string;
  pillars: Section[];
  fragranceTitle: string;
  storyTitle: string;
  storyText: string;
  storyImage: string;
  lifestyleTitle: string;
  /** heading is the room name, body is the image address */
  lifestyle: Section[];
  reviewsTitle: string;
  newsletterTitle: string;
  /** added after launch, so older homepages may not have it */
  reelsTitle?: string;
};

/** A short product video for the homepage. */
export type Reel = {
  slug: string;
  title: string;
  published: boolean;
  /** an uploaded /media/… file or a direct .mp4 / .webm address */
  video: string;
  poster: string;
  /** slug of the product it shows, or empty */
  product: string;
};

export type Settings = {
  slug: string;
  announcement: string;
  tagline: string;
  logo: string;
  shippingFlat: number;
  freeShippingOver: number;
  email: string;
  phone: string;
  address: string;
  instagram: string;
  facebook: string;
  pinterest: string;
  youtube: string;
};

export type Catalog = {
  products: Product[];
  collections: Collection[];
  fragrances: Fragrance[];
  settings: Settings;
};

export type Line = { id: string; qty: number };

export type QuoteItem = { id: string; slug: string; name: string; variant: string; price: number; qty: number };
export type Quote = {
  items: QuoteItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  coupon: string;
  couponMessage: string;
  problems: string[];
};

export type Address = { name: string; phone: string; line1: string; line2: string; city: string; state: string; pincode: string };

export type Order = {
  number: string;
  createdAt: string;
  status: string;
  email: string;
  address: Address;
  quote: Quote;
};

export type Review = { id: number; product: string; name: string; rating: number; title: string; body: string; status: string; createdAt: string };
