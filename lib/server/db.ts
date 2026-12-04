import "server-only";
import { mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { PREVIEW } from "../site";
import { DatabaseSync } from "node:sqlite";
import { SEED } from "./seed";

/*
  One SQLite file holds the store. Content (products, pages, settings…) is kept as JSON
  documents so the admin panel can edit any of it; transactional data has its own tables.
*/
export const DATA_DIR = PREVIEW ? path.join(tmpdir(), "candle-craftsman") : path.join(process.cwd(), "data");

const SCHEMA = `
CREATE TABLE IF NOT EXISTS docs (kind TEXT NOT NULL, id TEXT NOT NULL, data TEXT NOT NULL, position INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (kind, id));
CREATE TABLE IF NOT EXISTS customers (id INTEGER PRIMARY KEY, email TEXT NOT NULL UNIQUE, name TEXT NOT NULL, password TEXT NOT NULL, created_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, customer_id INTEGER NOT NULL, expires_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS orders (number TEXT PRIMARY KEY, access TEXT NOT NULL, customer_id INTEGER, email TEXT NOT NULL, status TEXT NOT NULL, data TEXT NOT NULL, created_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS reviews (id INTEGER PRIMARY KEY, product TEXT NOT NULL, customer_id INTEGER NOT NULL, name TEXT NOT NULL, rating INTEGER NOT NULL, title TEXT NOT NULL, body TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'pending', created_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS messages (id INTEGER PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL, subject TEXT NOT NULL, body TEXT NOT NULL, created_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS subscribers (email TEXT PRIMARY KEY, created_at TEXT NOT NULL);
`;

const store = globalThis as unknown as { __ccdb?: DatabaseSync };

export function db() {
  if (store.__ccdb) return store.__ccdb;
  mkdirSync(DATA_DIR, { recursive: true });
  const database = new DatabaseSync(path.join(DATA_DIR, "store.db"));
  database.exec("PRAGMA journal_mode = WAL; PRAGMA busy_timeout = 5000;");
  database.exec(SCHEMA);
  const { n } = database.prepare("SELECT COUNT(*) AS n FROM docs").get() as { n: number };
  if (!n) {
    const insert = database.prepare("INSERT OR IGNORE INTO docs (kind, id, data, position) VALUES (?, ?, ?, ?)");
    for (const [kind, docs] of Object.entries(SEED)) docs.forEach((doc, i) => insert.run(kind, doc.slug, JSON.stringify(doc), i));
  }
  store.__ccdb = database;
  return database;
}

/** Runs `fn` inside a write transaction, rolling back if it throws. */
export function transaction<T>(fn: () => T): T {
  const database = db();
  database.exec("BEGIN IMMEDIATE");
  try {
    const result = fn();
    database.exec("COMMIT");
    return result;
  } catch (error) {
    database.exec("ROLLBACK");
    throw error;
  }
}
