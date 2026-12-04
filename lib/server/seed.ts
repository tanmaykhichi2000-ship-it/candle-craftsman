/*
  FIRST-RUN CONTENT. Used only when the database is empty; afterwards everything is edited
  at /admin. Headlines and brand copy come from the project brief. Anything in [brackets]
  is information that has not been supplied. Products, prices and stock are DEMO entries.
*/
import type { Collection, Coupon, Fragrance, Home, Page, Post, Product, Reel, Settings } from "../types";

const un = (id: string) => `https://images.unsplash.com/photo-${id}`;
const PHOTO = {
  living: un("1774612541935-14b5efc16511"),
  bedroom: un("1686003571789-d60e9d0de1ca"),
  reading: un("1697029749544-ffa7f15f9dd0"),
  evening: un("1634799588893-8214fbf44a1b"),
  gifting: un("1701455542996-38923a75797c"),
  wrapped: un("1751450236048-aa1981f7bc2d"),
  linen: un("1677161190157-9f4f3432c3b4"),
  pour: un("1788537404964-cfa2d4d21fed"),
  wick: un("1794560777220-137bb7a5562b"),
};

/* Candle photographs: free Unsplash stock standing in for the brand's own. */
const SHOT = {
  hero: un("1601479604588-68d9e6d386b5"),
  amber: un("1714228499605-367154d9bdb2"),
  blossom: un("1612179543058-ab74d388e0ce"),
  boards: un("1630860218787-b73d3426c07c"),
  marble: un("1663130389081-08fc4d836328"),
  stoneware: un("1613161645210-13013d811d30"),
  petals: un("1604249180474-3ebaf8747373"),
  dried: un("1701312267590-50800a3365a1"),
};

const sizes = (small: number, large: number) => [
  { id: "small", label: "Small", price: small, stock: 20 },
  { id: "large", label: "Large", price: large, stock: 20 },
];

type Base = Pick<Product, "slug" | "name" | "variants" | "images" | "collections" | "fragrances"> & Partial<Product>;

const product = (p: Base): Product => ({
  demo: true,
  published: true,
  short: "",
  description:
    "This is a demo listing. [Add the product story: what it smells like, where it belongs at home and what makes it special.]",
  includes: [],
  notesTop: "",
  notesHeart: "",
  notesBase: "",
  wax: "Soy wax. [Add full ingredient information.]",
  weight: "",
  dimensions: "",
  burnTime: "",
  wick: "",
  care: "[Confirm care instructions.] Trim the wick before lighting, keep the candle on a heat-safe surface and never leave it unattended.",
  packaging: "",
  featured: false,
  bestseller: false,
  isNew: false,
  seoTitle: "",
  seoDescription: "",
  ...p,
});

const PRODUCTS: Product[] = [
  product({ slug: "signature-candle-01", name: "Signature Candle No. 1", variants: sizes(1490, 2490), images: [SHOT.amber], collections: ["signature", "warm-comforting"], fragrances: ["warm-comforting", "sweet-sensual"], featured: true, bestseller: true }),
  product({ slug: "floral-candle-01", name: "Floral Candle No. 1", variants: sizes(1290, 2190), images: [SHOT.blossom], collections: ["floral", "signature"], fragrances: ["floral-delicate", "relaxing-calming"], featured: true }),
  product({ slug: "woody-candle-01", name: "Woody Candle No. 1", variants: sizes(1390, 2290), images: [SHOT.boards], collections: ["woody-earthy"], fragrances: ["woody-earthy", "relaxing-calming"], featured: true, isNew: true }),
  product({ slug: "fresh-candle-01", name: "Fresh Candle No. 1", variants: sizes(1290, 2090), images: [SHOT.marble], collections: ["fresh-clean"], fragrances: ["fresh-clean"], isNew: true }),
  product({ slug: "warm-candle-01", name: "Warm Candle No. 1", variants: sizes(1390, 2390), images: [SHOT.stoneware], collections: ["warm-comforting", "woody-earthy", "signature"], fragrances: ["warm-comforting", "sweet-sensual"], featured: true }),
  product({ slug: "gift-set-01", name: "Gift Set No. 1", variants: [{ id: "set", label: "Set of 2", price: 2690, stock: 15 }], images: [], includes: ["signature-candle-01", "warm-candle-01"], collections: ["luxury-gifting"], fragrances: ["warm-comforting"] }),
  product({ slug: "gift-set-02", name: "Gift Set No. 2", variants: [{ id: "set", label: "Set of 2", price: 2390, stock: 15 }], images: [], includes: ["floral-candle-01", "fresh-candle-01"], collections: ["luxury-gifting"], fragrances: ["floral-delicate", "fresh-clean"] }),
  product({ slug: "gift-set-03", name: "Gift Set No. 3", variants: [{ id: "set", label: "Set of 5", price: 5990, stock: 10 }], images: [], includes: ["floral-candle-01", "woody-candle-01", "fresh-candle-01", "warm-candle-01", "signature-candle-01"], collections: ["luxury-gifting", "signature"], fragrances: ["warm-comforting", "floral-delicate", "woody-earthy", "fresh-clean"], featured: true }),
];

const col = (slug: string, name: string, intro: string, image: string): Collection => ({ slug, name, intro, image, seoTitle: "", seoDescription: "" });

const COLLECTIONS: Collection[] = [
  col("signature", "Signature Collection", "The pieces that best express Candle Craftsman.", SHOT.petals),
  col("floral", "Floral Collection", "Soft, petal-led fragrances for light-filled rooms.", SHOT.blossom),
  col("woody-earthy", "Woody & Earthy Collection", "Grounded fragrances with the depth of wood and earth.", SHOT.boards),
  col("warm-comforting", "Warm & Comforting Collection", "Enveloping fragrances for slow evenings.", SHOT.amber),
  col("fresh-clean", "Fresh & Clean Collection", "Bright, airy fragrances that open up a space.", SHOT.marble),
  col("luxury-gifting", "Luxury Gifting Collection", "Sets and pieces chosen for giving.", PHOTO.gifting),
];

const fr = (slug: string, name: string, intro: string, image: string): Fragrance => ({ slug, name, intro, image, notes: "[Add the notes used in this family.]" });

const FRAGRANCES: Fragrance[] = [
  fr("warm-comforting", "Warm & Comforting", "Soft, enveloping scents that make a room feel close and welcoming.", SHOT.stoneware),
  fr("woody-earthy", "Woody & Earthy", "Grounded scents that recall timber, soil and the outdoors.", SHOT.boards),
  fr("floral-delicate", "Floral & Delicate", "Light, petal-led scents with a gentle presence.", SHOT.blossom),
  fr("fresh-clean", "Fresh & Clean", "Crisp, airy scents that feel like an open window.", SHOT.dried),
  fr("sweet-sensual", "Sweet & Sensual", "Rounded, inviting scents for unhurried evenings.", SHOT.petals),
  fr("relaxing-calming", "Relaxing & Calming", "Quiet scents chosen for winding down.", PHOTO.linen),
];

const page = (slug: string, title: string, intro: string, image: string, sections: [string, string][]): Page => ({
  slug,
  title,
  intro,
  image,
  seoDescription: "",
  sections: sections.map(([heading, body]) => ({ heading, body })),
});

const PAGES: Page[] = [
  page("our-story", "Our Story", "An appreciation for the art of fragrance.", PHOTO.living, [
    ["Why fragrance", "A beautiful fragrance has the power to transform an ordinary moment into something memorable."],
    ["How we work", "We bring together handmade craftsmanship, soy wax and thoughtfully selected fragrances to create candles that complement your spaces and everyday rituals."],
    ["The founder", "[Add the founder's story: who started Candle Craftsman, when, where and why.]"],
  ]),
  page("our-craft", "Our Craft", "Handmade soy wax candles, with attention given to every step.", PHOTO.pour, [
    ["Soy wax", "Candle Craftsman works with soy wax. [Add the reason for choosing it and the supplier details you can verify.]"],
    ["A vegan approach", "Our soy candles are vegan. [Add any certification, if held.]"],
    ["Choosing fragrance", "Fragrances are thoughtfully selected for the character they bring to a space. [Describe your selection and testing process.]"],
    ["Made by hand", "Each candle is handmade. [Describe the preparation: melting, blending, pouring and curing.]"],
    ["Quality", "[Describe the checks each candle goes through before it is sent out.]"],
    ["Caring for your candle", "[Confirm these instructions.] Trim the wick before lighting. Keep the candle on a heat-safe surface, away from draughts, children and pets, and never leave it unattended."],
  ]),
  page("gifting", "Gifting", "Thoughtful candles for the moments worth marking.", PHOTO.wrapped, [
    ["Birthdays", "A fragrance chosen for the person, in a piece they can keep."],
    ["Anniversaries", "A warm way to mark another year together."],
    ["Festive occasions", "For the weeks when homes are open and lamps are lit."],
    ["Housewarming", "A first light for a new address."],
    ["Weddings", "For couples, hosts and guests. [Add favour options if you offer them.]"],
    ["Corporate gifting", "For teams and clients. Tell us your quantity and date. [Add lead times and minimum order.]"],
    ["Bulk orders", "Write to us with what you need. [Add bulk pricing terms.]"],
  ]),
  page("faq", "Frequently asked questions", "Answers to common questions.", "", [
    ["What are your candles made of?", "Soy wax. [Add full ingredient information.]"],
    ["Are your candles vegan?", "Yes, our soy candles are vegan."],
    ["How long will a candle burn?", "[Add verified burn times for each size.]"],
    ["How should I care for my candle?", "[Confirm care instructions.] Trim the wick before lighting and never leave a candle unattended."],
    ["When will my order arrive?", "[Add dispatch and delivery times.]"],
    ["Can I return an order?", "[Add your returns terms.]"],
  ]),
  page("shipping", "Shipping", "How orders reach you.", "", [
    ["Delivery areas", "[List the places you deliver to.]"],
    ["Charges", "Shipping charges are shown at checkout. [Confirm the rates; the current ones are demo values.]"],
    ["Dispatch and delivery times", "[Add timelines.]"],
  ]),
  page("returns", "Returns & refunds", "What to do if something is not right.", "", [
    ["Eligibility", "[Add what can be returned and within how many days.]"],
    ["Damaged items", "[Explain how to report damage in transit.]"],
    ["Refunds", "[Add the method and timeline for refunds.]"],
  ]),
  page("privacy", "Privacy policy", "How personal information is handled. This is a placeholder, not legal advice.", "", [
    ["What we collect", "Account details, delivery details, order history, messages you send and your email address if you subscribe. [Review with a legal adviser.]"],
    ["How it is used", "[Describe the purposes, retention periods and any third parties.]"],
    ["Your choices", "[Explain how to access, correct or delete information, and give a contact.]"],
  ]),
  page("terms", "Terms of service", "Terms for using this store. This is a placeholder, not legal advice.", "", [
    ["The business", "[Add the registered name, address and tax details.]"],
    ["Orders and pricing", "[Add terms on acceptance, pricing and cancellation.]"],
    ["Liability", "[Add the clauses your adviser recommends, including candle safety.]"],
  ]),
];

const post = (slug: string, title: string, excerpt: string, image: string, body: string): Post => ({
  slug,
  title,
  excerpt,
  image,
  body,
  date: "2026-12-01",
  published: true,
});

const POSTS: Post[] = [
  post("choosing-a-fragrance-for-each-room", "Choosing a fragrance for each room", "A simple way to think about scent at home.", PHOTO.living, "[Sample article. Replace or edit before publishing.]\n\nStart with what the room is for. Where people gather, a warm and generous scent can feel welcoming. Where you rest, something quieter may sit better.\n\nTry one candle at a time and give the room an hour before deciding."),
  post("looking-after-your-candle", "Looking after your candle", "Small habits that help a candle burn well.", PHOTO.wick, "[Sample article. Confirm the advice before publishing.]\n\nTrim the wick before each lighting. Set the candle on a level, heat-safe surface away from draughts.\n\nNever leave a lit candle unattended."),
  post("a-quiet-evening-ritual", "A quiet evening ritual", "Making space for a beautiful moment.", PHOTO.reading, "[Sample article.]\n\nPut the phone away, light a candle and open a book. The point is not the length of the ritual but that it happens."),
];

const HOME: Home = {
  slug: "home",
  heroTitle: "A Little Flame. A Lasting Feeling.",
  heroText: "Discover thoughtfully crafted soy wax candles, enriched with beautiful fragrances to bring warmth, elegance and character into your everyday spaces.",
  heroImage: SHOT.hero,
  introTitle: "More Than Just a Candle.",
  introText: "A beautiful fragrance has the power to transform an ordinary moment into something memorable.\n\nAt Candle Craftsman, we bring together handmade craftsmanship, soy wax and thoughtfully selected fragrances to create candles that complement your spaces and everyday rituals.",
  introImage: PHOTO.linen,
  collectionsTitle: "Find Your Signature Fragrance.",
  philosophyTitle: "Thoughtfully Made. Beautifully Experienced.",
  pillars: [
    { heading: "Handmade Craftsmanship", body: "Made by hand, with care for the details you see and the ones you don't." },
    { heading: "Vegan Soy Wax", body: "Soy wax candles with a vegan approach." },
    { heading: "Distinctive Fragrances", body: "Thoughtfully selected scents that give a space its character." },
  ],
  fragranceTitle: "Every Fragrance Tells a Story.",
  storyTitle: "An Appreciation for the Art of Fragrance.",
  storyText: "We believe a candle should do more than fill a shelf. It should set a mood, mark a moment and make a room feel like yours.",
  storyImage: PHOTO.wick,
  lifestyleTitle: "Make Space for Beautiful Moments.",
  lifestyle: [
    { heading: "Living rooms", body: PHOTO.living },
    { heading: "Bedrooms", body: PHOTO.bedroom },
    { heading: "Reading corners", body: PHOTO.reading },
    { heading: "Relaxing evenings", body: PHOTO.evening },
    { heading: "Gifting", body: PHOTO.gifting },
  ],
  reviewsTitle: "Words That Make Us Smile.",
  newsletterTitle: "A Little More Warmth in Your Inbox.",
};

const SETTINGS: Settings = {
  slug: "site",
  announcement: "",
  tagline: "A Little Flame. A Lasting Feeling.",
  logo: "",
  shippingFlat: 99,
  freeShippingOver: 2500,
  email: "[Contact email]",
  phone: "[Phone number]",
  address: "[Business address]",
  instagram: "",
  facebook: "",
  pinterest: "",
  youtube: "",
};

/* DEMO product videos: free Pexels clips (Pexels License), hot-linked. They do not show Candle Craftsman products. */
const reel = (slug: string, title: string, file: string, product: string): Reel => ({ slug, title, video: `https://videos.pexels.com/video-files/${file}`, poster: "", product, published: true });
const REELS: Reel[] = [
  reel("demo-first-light", "The first light", "6753499/6753499-sd_540_960_25fps.mp4", "signature-candle-01"),
  reel("demo-set-for-the-evening", "Set for the evening", "6754306/6754306-sd_540_960_25fps.mp4", "floral-candle-01"),
  reel("demo-poured-by-hand", "Poured by hand", "8271971/8271971-hd_720_1366_25fps.mp4", "woody-candle-01"),
  reel("demo-finishing-each-jar", "Finishing each jar", "6754433/6754433-sd_540_960_25fps.mp4", "warm-candle-01"),
  reel("demo-after-the-flame", "After the flame", "6577554/6577554-sd_540_936_30fps.mp4", "fresh-candle-01"),
];

const COUPONS: Coupon[] = [{ slug: "DEMO10", type: "percent", value: 10, minimum: 1500, active: true }];

export const SEED: Record<string, { slug: string }[]> = {
  product: PRODUCTS,
  collection: COLLECTIONS,
  fragrance: FRAGRANCES,
  page: PAGES,
  post: POSTS,
  coupon: COUPONS,
  reel: REELS,
  home: [HOME],
  settings: [SETTINGS],
};
