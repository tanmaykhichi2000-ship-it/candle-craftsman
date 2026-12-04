import "server-only";
import { createHash, createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "./db";

const SESSION = "cc_session";
const ADMIN = "cc_admin";
const DAY = 86_400_000;

const cookieOptions = (maxAge: number) => ({
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge,
});
const sha = (value: string) => createHash("sha256").update(value).digest("hex");
const same = (a: string, b: string) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

export function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  return `${salt}:${scryptSync(password, salt, 64).toString("hex")}`;
}
export function checkPassword(password: string, stored: string) {
  const [salt, hash] = stored.split(":");
  return same(scryptSync(password, salt, 64).toString("hex"), hash);
}

/* A small in-memory brake on password guessing. */
const attempts = new Map<string, { n: number; until: number }>();
export function tooManyAttempts(key: string) {
  const now = Date.now();
  const entry = attempts.get(key);
  if (!entry || entry.until < now) {
    attempts.set(key, { n: 1, until: now + 10 * 60_000 });
    return false;
  }
  entry.n += 1;
  return entry.n > 8;
}

/* Customers */
export type Customer = { id: number; email: string; name: string };

export async function startSession(customerId: number) {
  const token = randomBytes(32).toString("hex");
  db().prepare("INSERT INTO sessions (token, customer_id, expires_at) VALUES (?, ?, ?)").run(sha(token), customerId, Date.now() + 30 * DAY);
  (await cookies()).set(SESSION, token, cookieOptions((30 * DAY) / 1000));
}
export async function getCustomer(): Promise<Customer | null> {
  const token = (await cookies()).get(SESSION)?.value;
  if (!token) return null;
  const row = db()
    .prepare(
      "SELECT c.id, c.email, c.name FROM sessions s JOIN customers c ON c.id = s.customer_id WHERE s.token = ? AND s.expires_at > ?",
    )
    .get(sha(token), Date.now()) as Customer | undefined;
  return row ? { id: row.id, email: row.email, name: row.name } : null;
}
export async function endSession() {
  const jar = await cookies();
  const token = jar.get(SESSION)?.value;
  if (token) db().prepare("DELETE FROM sessions WHERE token = ?").run(sha(token));
  jar.delete(SESSION);
}

/* Store owner: one password, set in .env.local, and a signed cookie. */
export const adminConfigured = () => Boolean(process.env.ADMIN_PASSWORD && process.env.SESSION_SECRET);
const sign = (expiry: string) => createHmac("sha256", process.env.SESSION_SECRET!).update(`admin:${expiry}`).digest("hex");

export async function startAdminSession(password: string) {
  if (!adminConfigured() || !same(sha(password), sha(process.env.ADMIN_PASSWORD!))) return false;
  const expiry = String(Date.now() + DAY);
  (await cookies()).set(ADMIN, `${expiry}.${sign(expiry)}`, cookieOptions(DAY / 1000));
  return true;
}
export async function isAdmin() {
  const value = (await cookies()).get(ADMIN)?.value;
  if (!value || !adminConfigured()) return false;
  const [expiry, mac] = value.split(".");
  return Boolean(mac) && Number(expiry) > Date.now() && same(mac, sign(expiry));
}
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}
export async function endAdminSession() {
  (await cookies()).delete(ADMIN);
}
