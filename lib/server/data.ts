import "server-only";
import { inr } from "../format";
import { connection } from "next/server";
import type { Catalog, Collection, Coupon, Fragrance, Home, Page, Post, Product, Reel, Review, Settings } from "../types";
import { PREVIEW } from "../site";
import { db } from "./db";

type Row = { data: string };

export function readAll<T>(kind: string): T[] {
  return (db().prepare("SELECT data FROM docs WHERE kind = ? ORDER BY position, id").all(kind) as Row[]).map((r) => JSON.parse(r.data) as T);
}
export function readDoc<T>(kind: string, id: string): T | null {
  const row = db().prepare("SELECT data FROM docs WHERE kind = ? AND id = ?").get(kind, id) as Row | undefined;
  return row ? (JSON.parse(row.data) as T) : null;
}
export function writeDoc(kind: string, id: string, doc: unknown) {
  db()
    .prepare(
      `INSERT INTO docs (kind, id, data, position) VALUES (?, ?, ?, (SELECT COALESCE(MAX(position), -1) + 1 FROM docs WHERE kind = ?))
       ON CONFLICT (kind, id) DO UPDATE SET data = excluded.data`,
    )
    .run(kind, id, JSON.stringify(doc), kind);
}
export function deleteDoc(kind: string, id: string) {
  db().prepare("DELETE FROM docs WHERE kind = ? AND id = ?").run(kind, id);
}

/* The storefront always reads live data, so these wait for a real request. */
export async function getProducts() {
  await connection();
  return readAll<Product>("product").filter((p) => p.published);
}
export async function getProduct(slug: string) {
  await connection();
  const p = readDoc<Product>("product", slug);
  return p?.published ? p : null;
}
export async function getCollections() {
  await connection();
  return readAll<Collection>("collection");
}
export async function getFragrances() {
  await connection();
  return readAll<Fragrance>("fragrance");
}
export async function getSettings() {
  await connection();
  const settings = readDoc<Settings>("settings", "site")!;
  // a preview says so plainly, unless the owner has set their own announcement
  return PREVIEW && !settings.announcement ? { ...settings, announcement: "Preview site: orders, accounts and changes are not saved." } : settings;
}
export async function getHome() {
  await connection();
  return readDoc<Home>("home", "home")!;
}
export async function getReels() {
  await connection();
  return readAll<Reel>("reel").filter((r) => r.published && r.video);
}
/** A page, with {email}, {phone}, {address} and {shipping rates} filled in from Store settings. */
export async function getPage(slug: string) {
  await connection();
  const page = readDoc<Page>("page", slug);
  if (!page) return page;
  const { email, phone, address, shippingFlat: flat, freeShippingOver: over } = readDoc<Settings>("settings", "site")!;
  const values: Record<string, string> = {
    "{email}": email,
    "{phone}": phone,
    "{address}": address,
    "{shipping rates}":
      flat <= 0 ? "Shipping is free on every order." : `Shipping is ${inr(flat)} per order.${over > 0 ? ` It is free when your order comes to ${inr(over)} or more after any discount.` : ""}`,
  };
  const fill = (text: string) => text.replace(/\{[a-z ]+\}/g, (token) => values[token] ?? token);
  return { ...page, sections: page.sections.map((s) => ({ ...s, body: fill(s.body) })) };
}
export async function getPosts() {
  await connection();
  return readAll<Post>("post")
    .filter((p) => p.published)
    .sort((a, b) => b.date.localeCompare(a.date));
}
export function findCoupon(code: string) {
  return readDoc<Coupon>("coupon", code.trim().toUpperCase());
}
export async function getCatalog(): Promise<Catalog> {
  const [products, collections, fragrances, settings] = await Promise.all([getProducts(), getCollections(), getFragrances(), getSettings()]);
  return { products, collections, fragrances, settings };
}
export async function getReviews(product?: string) {
  await connection();
  const sql = `SELECT id, product, name, rating, title, body, status, created_at AS createdAt FROM reviews WHERE status = 'approved'`;
  return (product ? db().prepare(`${sql} AND product = ? ORDER BY id DESC`).all(product) : db().prepare(`${sql} ORDER BY id DESC LIMIT 6`).all()) as unknown as Review[];
}
