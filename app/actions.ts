"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { checkPassword, endSession, getCustomer, hashPassword, startSession, tooManyAttempts } from "@/lib/server/auth";
import { readDoc } from "@/lib/server/data";
import { db } from "@/lib/server/db";
import { createOrder, makeQuote } from "@/lib/server/orders";
import type { Address, Line, Product, Quote } from "@/lib/types";

export type FormState = { ok: boolean; message: string };

const text = (form: FormData, key: string, max = 200) => String(form.get(key) ?? "").trim().slice(0, max);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const fail = (message: string): FormState => ({ ok: false, message });

export async function quoteCart(lines: Line[], coupon: string): Promise<Quote> {
  return makeQuote(lines, coupon);
}

export async function placeOrder(input: {
  lines: Line[];
  coupon: string;
  email: string;
  address: Address;
}): Promise<{ ok: true; url: string } | { ok: false; message: string }> {
  const email = String(input.email ?? "").trim().toLowerCase();
  const clean = (v: unknown, max = 120) => String(v ?? "").trim().slice(0, max);
  const a = input.address ?? ({} as Address);
  const address: Address = {
    name: clean(a.name),
    phone: clean(a.phone, 20),
    line1: clean(a.line1, 160),
    line2: clean(a.line2, 160),
    city: clean(a.city),
    state: clean(a.state),
    pincode: clean(a.pincode, 10),
  };
  if (!EMAIL.test(email)) return { ok: false, message: "Enter a valid email address." };
  if (!address.name || !address.line1 || !address.city || !address.state) return { ok: false, message: "Complete your delivery address." };
  if (!/^[+\d][\d\s-]{7,}$/.test(address.phone)) return { ok: false, message: "Enter a valid phone number." };
  if (!/^\d{6}$/.test(address.pincode)) return { ok: false, message: "Enter a 6-digit PIN code." };
  try {
    const customer = await getCustomer();
    const { order, access } = await createOrder({ lines: input.lines, coupon: input.coupon, email, address, customerId: customer?.id ?? null });
    return { ok: true, url: `/order/${order.number}?key=${access}` };
  } catch (error) {
    return { ok: false, message: error instanceof Error ? error.message : "The order could not be saved." };
  }
}

export async function register(_: FormState, form: FormData): Promise<FormState> {
  const name = text(form, "name", 80);
  const email = text(form, "email").toLowerCase();
  const password = String(form.get("password") ?? "");
  if (!name || !EMAIL.test(email)) return fail("Enter your name and a valid email.");
  if (password.length < 8 || password.length > 128) return fail("Use a password of 8 to 128 characters.");
  if (tooManyAttempts(`register:${email}`)) return fail("Too many attempts. Try again in a few minutes.");
  if (db().prepare("SELECT 1 FROM customers WHERE email = ?").get(email)) return fail("An account with this email already exists. Sign in instead.");
  const result = db()
    .prepare("INSERT INTO customers (email, name, password, created_at) VALUES (?, ?, ?, ?)")
    .run(email, name, hashPassword(password), new Date().toISOString());
  await startSession(Number(result.lastInsertRowid));
  redirect("/account");
}

export async function login(_: FormState, form: FormData): Promise<FormState> {
  const email = text(form, "email").toLowerCase();
  const password = String(form.get("password") ?? "").slice(0, 128);
  if (tooManyAttempts(`login:${email}`)) return fail("Too many attempts. Try again in a few minutes.");
  const row = db().prepare("SELECT id, password FROM customers WHERE email = ?").get(email) as { id: number; password: string } | undefined;
  if (!row || !checkPassword(password, row.password)) return fail("That email and password don’t match.");
  await startSession(row.id);
  redirect("/account");
}

export async function logout() {
  await endSession();
  redirect("/account");
}

export async function submitReview(_: FormState, form: FormData): Promise<FormState> {
  const customer = await getCustomer();
  if (!customer) return fail("Sign in to write a review.");
  const product = text(form, "product", 80);
  const rating = Number(form.get("rating"));
  const title = text(form, "title", 100);
  const body = text(form, "body", 1500);
  if (!readDoc<Product>("product", product)) return fail("Product not found.");
  if (!Number.isInteger(rating) || rating < 1 || rating > 5 || !body) return fail("Choose a rating and write a few words.");
  if (db().prepare("SELECT 1 FROM reviews WHERE product = ? AND customer_id = ?").get(product, customer.id)) {
    return fail("You have already reviewed this product.");
  }
  db()
    .prepare("INSERT INTO reviews (product, customer_id, name, rating, title, body, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)")
    .run(product, customer.id, customer.name, rating, title, body, new Date().toISOString());
  revalidatePath(`/products/${product}`);
  return { ok: true, message: "Thank you. Your review will appear once it has been approved." };
}

export async function sendMessage(_: FormState, form: FormData): Promise<FormState> {
  const name = text(form, "name", 80);
  const email = text(form, "email").toLowerCase();
  const subject = text(form, "subject", 120);
  const body = text(form, "message", 3000);
  if (text(form, "website")) return { ok: true, message: "Thank you." }; // honeypot
  if (!name || !EMAIL.test(email) || !body) return fail("Enter your name, a valid email and a message.");
  if (tooManyAttempts(`contact:${email}`)) return fail("Too many messages. Try again in a few minutes.");
  db().prepare("INSERT INTO messages (name, email, subject, body, created_at) VALUES (?, ?, ?, ?, ?)").run(name, email, subject, body, new Date().toISOString());
  return { ok: true, message: "Your message has been saved. Email delivery isn’t connected yet, so replies are not automatic." };
}

export async function subscribe(_: FormState, form: FormData): Promise<FormState> {
  const email = text(form, "email").toLowerCase();
  if (!EMAIL.test(email)) return fail("Enter a valid email address.");
  db().prepare("INSERT OR IGNORE INTO subscribers (email, created_at) VALUES (?, ?)").run(email, new Date().toISOString());
  return { ok: true, message: "Thank you. Your email is on the list." };
}
