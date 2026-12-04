import type { StaticImageData } from "next/image";
import baarish from "@/public/images/baarish.jpg";
import chandan from "@/public/images/chandan.jpg";
import khus from "@/public/images/khus.jpg";
import mogra from "@/public/images/mogra.jpg";
import oudh from "@/public/images/oudh.jpg";

/*
  SAMPLE CATALOGUE. Names, prices, weights, burn times, notes and materials are
  design placeholders. Replace them with real product data before launch.
*/

export type SizeId = "classic" | "mini";

export const SIZES: Record<SizeId, { label: string; weight: string; burn: string }> = {
  classic: { label: "Classic", weight: "220 g", burn: "45 hours" },
  mini: { label: "Mini", weight: "80 g", burn: "18 hours" },
};

export type Product = {
  slug: string;
  no: string;
  name: string;
  clock: string;
  meridiem: "am" | "pm";
  period: string;
  family: string;
  line: string;
  description: string;
  notes: { top: string; heart: string; base: string };
  vessel: string;
  vesselNote: string;
  price: Record<SizeId, number>;
  image: StaticImageData;
  alt: string;
  /** object-position that keeps the vessel centred in portrait crops */
  focus: string;
  /** multiplier for `sizes` when a landscape image is cover-cropped to portrait */
  crop: number;
  flame: { x: number; y: number };
  detail: { x: number; y: number; label: string };
  tone: { bg: string; ink: string; cta: string; ctaInk: string; mood: string };
  match: { rooms: string[]; times: string[]; feels: string[] };
};

export const PRODUCTS: Product[] = [
  {
    slug: "mogra",
    no: "01",
    name: "Mogra",
    clock: "6:00",
    meridiem: "am",
    period: "First light",
    family: "Floral",
    line: "Jasmine, before the house wakes.",
    description:
      "The smell of a fresh gajra and a window just opened. Mogra opens green and dewy, turns heady at its centre and settles into something soft as warm milk.",
    notes: { top: "Green leaf, dew", heart: "Mogra, tuberose", base: "Milk accord, white musk" },
    vessel: "Ivory-glazed stoneware",
    vesselNote: "Pinched slightly at the rim, so no two openings are the same.",
    price: { classic: 1950, mini: 750 },
    image: mogra,
    alt: "Lit candle in an ivory ceramic vessel on a pale stone block beside fresh jasmine flowers",
    focus: "50% 55%",
    crop: 1,
    flame: { x: 0.498, y: 0.453 },
    detail: { x: 0.31, y: 0.69, label: "Fresh mogra" },
    tone: { bg: "#dcbfae", ink: "#2a1710", cta: "#5c1a17", ctaInk: "#f7f0e4", mood: "Dawn rose: tenderness, a gentle start" },
    match: { rooms: ["entrance", "bedroom"], times: ["morning"], feels: ["soft", "fresh"] },
  },
  {
    slug: "pehli-baarish",
    no: "02",
    name: "Pehli Baarish",
    clock: "11:00",
    meridiem: "am",
    period: "First rain",
    family: "Earth",
    line: "The first rain on warm earth.",
    description:
      "That minute when the monsoon arrives and the ground breathes out. Wet stone and a mitti accord, held down by the dark sweetness of vetiver root.",
    notes: { top: "Rain air, wet leaf", heart: "Mitti accord", base: "Vetiver root, wet stone" },
    vessel: "Matte black stoneware",
    vesselNote: "Throwing rings left visible, with a finish as dry as river rock.",
    price: { classic: 2450, mini: 890 },
    image: baarish,
    alt: "Lit candle in a ribbed matte black vessel on a wet slate slab with moss",
    focus: "50% 55%",
    crop: 1,
    flame: { x: 0.498, y: 0.443 },
    detail: { x: 0.3, y: 0.72, label: "Moss after rain" },
    tone: { bg: "#46543f", ink: "#f7f0e4", cta: "#f2922c", ctaInk: "#150e0a", mood: "Monsoon sage: renewal and calm" },
    match: { rooms: ["study", "entrance"], times: ["midday", "morning"], feels: ["fresh", "deep"] },
  },
  {
    slug: "khus-and-lime",
    no: "03",
    name: "Khus & Lime",
    clock: "3:00",
    meridiem: "pm",
    period: "High afternoon",
    family: "Green",
    line: "A cool room in a hot afternoon.",
    description:
      "Khus screens dripping at the windows, nimbu on the table. Sharp lime peel over the cool, rooty green of vetiver grass.",
    notes: { top: "Lime peel", heart: "Khus (vetiver)", base: "Dry grass, cedar" },
    vessel: "Moss-glazed stoneware",
    vesselNote: "The glaze pools and breaks differently on every piece.",
    price: { classic: 2150, mini: 820 },
    image: khus,
    alt: "Lit candle in a glossy green glazed vessel on travertine with vetiver roots and a cut lime",
    focus: "50% 55%",
    crop: 1,
    flame: { x: 0.498, y: 0.42 },
    detail: { x: 0.76, y: 0.67, label: "Cut lime" },
    tone: { bg: "#66551c", ink: "#f9f1df", cta: "#f2922c", ctaInk: "#150e0a", mood: "Khus olive: balance and cool focus" },
    match: { rooms: ["study", "dining"], times: ["midday"], feels: ["fresh", "warm"] },
  },
  {
    slug: "chandan-saffron",
    no: "04",
    name: "Chandan Saffron",
    clock: "6:30",
    meridiem: "pm",
    period: "Dusk",
    family: "Wood",
    line: "Sandalwood as the sky turns.",
    description:
      "The hour of lamps being lit. Saffron arrives first, honeyed and dry, then creamy sandalwood and a long amber glow.",
    notes: { top: "Saffron", heart: "Sandalwood accord", base: "Amber, cedar" },
    vessel: "Unglazed terracotta",
    vesselNote: "Bare clay, sealed inside, that darkens gently where hands hold it.",
    price: { classic: 2650, mini: 950 },
    image: chandan,
    alt: "Lit candle in a terracotta vessel on red stone with sandalwood shavings and saffron",
    focus: "50% 55%",
    crop: 1,
    flame: { x: 0.498, y: 0.433 },
    detail: { x: 0.29, y: 0.69, label: "Sandalwood & saffron" },
    tone: { bg: "#8a351a", ink: "#fdf1e0", cta: "#f4c97d", ctaInk: "#150e0a", mood: "Dusk terracotta: warmth and togetherness" },
    match: { rooms: ["dining", "entrance"], times: ["evening"], feels: ["warm", "soft"] },
  },
  {
    slug: "oudh-smoke",
    no: "05",
    name: "Oudh Smoke",
    clock: "10:00",
    meridiem: "pm",
    period: "Late night",
    family: "Smoke",
    line: "Deep and quiet, after everyone’s in.",
    description:
      "For the last hour, when conversation slows. A clove spark, a resinous oudh accord and the soft smoke of worn leather.",
    notes: { top: "Clove", heart: "Oudh accord", base: "Smoked leather, amber" },
    vessel: "Charcoal stoneware",
    vesselNote: "Rounded like a cupped palm, burnished to a low satin.",
    price: { classic: 3400, mini: 1190 },
    image: oudh,
    alt: "Lit candle in a charcoal vessel on a rough red stone with a deep red anthurium",
    focus: "74% 50%",
    crop: 2.2,
    flame: { x: 0.635, y: 0.42 },
    detail: { x: 0.78, y: 0.45, label: "Anthurium, after dark" },
    tone: { bg: "#230d0e", ink: "#f7f0e4", cta: "#f2922c", ctaInk: "#150e0a", mood: "Night maroon: depth and indulgence" },
    match: { rooms: ["bedroom", "study"], times: ["night", "evening"], feels: ["deep", "warm"] },
  },
];

export const SET = {
  slug: "the-whole-day",
  name: "The Whole Day",
  detail: "All five hours · 5 × 80 g",
  price: 4250,
};

export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);

export const inr = (value: number) => `₹${value.toLocaleString("en-IN")}`;
