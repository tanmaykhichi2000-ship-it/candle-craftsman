import "server-only";
import { randomBytes } from "node:crypto";
import { inr } from "../format";
import type { Address, Line, Order, Product, Quote, Settings } from "../types";
import { findCoupon, readDoc, writeDoc } from "./data";
import { db, transaction } from "./db";
import { payments } from "./payments";

export const ORDER_STATUSES = ["Awaiting payment", "Paid", "Packed", "Shipped", "Delivered", "Cancelled"];

/** Prices, stock, coupon and shipping are always worked out here, never trusted from the browser. */
export function makeQuote(lines: Line[], code = ""): Quote {
  const settings = readDoc<Settings>("settings", "site")!;
  const problems: string[] = [];
  const items = lines.slice(0, 50).flatMap((line) => {
    const [slug, variantId] = String(line.id).split(":");
    const product = readDoc<Product>("product", slug);
    const variant = product?.variants.find((v) => v.id === variantId);
    const qty = Math.max(0, Math.min(20, Math.floor(Number(line.qty)) || 0));
    if (!product?.published || !variant || !qty) {
      problems.push("An item in your cart is no longer available and was left out.");
      return [];
    }
    if (variant.stock < qty) {
      problems.push(variant.stock ? `Only ${variant.stock} of ${product.name} (${variant.label}) left.` : `${product.name} (${variant.label}) is sold out.`);
    }
    return [{ id: line.id, slug, name: product.name, variant: variant.label, price: variant.price, qty: Math.min(qty, variant.stock) }];
  }).filter((i) => i.qty > 0);

  const subtotal = items.reduce((n, i) => n + i.price * i.qty, 0);
  let discount = 0;
  let coupon = "";
  let couponMessage = "";
  if (code.trim()) {
    const found = findCoupon(code);
    if (!found?.active) couponMessage = "That code isn’t valid.";
    else if (subtotal < found.minimum) couponMessage = `This code needs a subtotal of at least ${inr(found.minimum)}.`;
    else {
      coupon = found.slug;
      discount = Math.min(subtotal, found.type === "percent" ? Math.round((subtotal * found.value) / 100) : found.value);
      couponMessage = `${coupon} applied.`;
    }
  }
  const after = subtotal - discount;
  const shipping = !items.length || after >= settings.freeShippingOver ? 0 : settings.shippingFlat;
  return { items, subtotal, discount, shipping, total: after + shipping, coupon, couponMessage, problems };
}

export async function createOrder(input: { lines: Line[]; coupon: string; email: string; address: Address; customerId: number | null }) {
  const created = transaction(() => {
    const quote = makeQuote(input.lines, input.coupon);
    if (!quote.items.length) throw new Error("Your cart is empty.");
    if (quote.problems.length) throw new Error(quote.problems[0]);
    // Reserve stock in the same transaction that records the order.
    for (const item of quote.items) {
      const product = readDoc<Product>("product", item.slug)!;
      const variantId = item.id.split(":")[1];
      product.variants = product.variants.map((v) => (v.id === variantId ? { ...v, stock: v.stock - item.qty } : v));
      writeDoc("product", item.slug, product);
    }
    const number = `CC-${Date.now().toString(36).toUpperCase()}-${randomBytes(2).toString("hex").toUpperCase()}`;
    const access = randomBytes(16).toString("hex");
    const order: Order = { number, createdAt: new Date().toISOString(), status: "Awaiting payment", email: input.email, address: input.address, quote };
    db()
      .prepare("INSERT INTO orders (number, access, customer_id, email, status, data, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)")
      .run(number, access, input.customerId, input.email, order.status, JSON.stringify(order), order.createdAt);
    return { order, access };
  });
  await payments.start(created.order);
  return created;
}

type Row = { data: string; status: string; access: string; customer_id: number | null };
const hydrate = (r: Row): Order => ({ ...(JSON.parse(r.data) as Order), status: r.status });

export function findOrder(number: string) {
  const row = db().prepare("SELECT data, status, access, customer_id FROM orders WHERE number = ?").get(number) as Row | undefined;
  return row ? { order: hydrate(row), access: row.access, customerId: row.customer_id } : null;
}
export function ordersFor(customerId: number) {
  return (db().prepare("SELECT data, status, access, customer_id FROM orders WHERE customer_id = ? ORDER BY created_at DESC").all(customerId) as Row[]).map(
    (r) => ({ ...hydrate(r), access: r.access }),
  );
}
export function allOrders() {
  return (db().prepare("SELECT data, status, access, customer_id FROM orders ORDER BY created_at DESC").all() as Row[]).map(hydrate);
}
/** Cancelling returns the reserved stock; leaving "Cancelled" reserves it again. */
export function setOrderStatus(number: string, status: string) {
  if (!ORDER_STATUSES.includes(status)) return;
  transaction(() => {
    const found = findOrder(number);
    if (!found || found.order.status === status) return;
    const direction = status === "Cancelled" ? 1 : found.order.status === "Cancelled" ? -1 : 0;
    if (direction) {
      for (const item of found.order.quote.items) {
        const product = readDoc<Product>("product", item.slug);
        if (!product) continue;
        const variantId = item.id.split(":")[1];
        product.variants = product.variants.map((v) => (v.id === variantId ? { ...v, stock: Math.max(0, v.stock + direction * item.qty) } : v));
        writeDoc("product", item.slug, product);
      }
    }
    db().prepare("UPDATE orders SET status = ? WHERE number = ?").run(status, number);
  });
}
