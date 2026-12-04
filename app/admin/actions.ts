"use server";

import { randomBytes } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { KINDS, type Field } from "@/lib/server/admin-schema";
import { endAdminSession, requireAdmin, startAdminSession, tooManyAttempts } from "@/lib/server/auth";
import { deleteDoc, readDoc, writeDoc } from "@/lib/server/data";
import { DATA_DIR, db } from "@/lib/server/db";
import { setOrderStatus } from "@/lib/server/orders";

export async function adminLogin(form: FormData) {
  if (tooManyAttempts("admin")) redirect("/admin/login?error=wait");
  if (!(await startAdminSession(String(form.get("password") ?? "")))) redirect("/admin/login?error=1");
  redirect("/admin");
}
export async function adminLogout() {
  await endAdminSession();
  redirect("/admin/login");
}

const TYPES: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/avif": "avif", "image/svg+xml": "svg", "video/mp4": "mp4", "video/webm": "webm" };
const MB = 1024 * 1024;

async function saveUpload(file: File) {
  const ext = TYPES[file.type];
  if (!ext || file.size > (file.type.startsWith("video/") ? 60 : 8) * MB) return null;
  const name = `${Date.now()}-${randomBytes(4).toString("hex")}.${ext}`;
  const dir = path.join(DATA_DIR, "uploads");
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, name), Buffer.from(await file.arrayBuffer()));
  return `/media/${name}`;
}

const lines = (value: string) => value.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
const idFrom = (label: string) => label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "option";

async function readField(field: Field, form: FormData) {
  const raw = String(form.get(field.name) ?? "").replace(/\r\n/g, "\n");
  const files = form.getAll(`upload:${field.name}`).filter((f): f is File => f instanceof File && f.size > 0);
  const uploaded = (await Promise.all(files.map(saveUpload))).filter((u): u is string => Boolean(u));
  switch (field.type) {
    case "bool":
      return form.get(field.name) === "on";
    case "number":
      return Math.max(0, Number(raw) || 0);
    case "multi":
      return form.getAll(field.name).map(String);
    case "image":
    case "video":
      return uploaded[0] ?? raw.trim();
    case "images":
      return [...lines(raw), ...uploaded];
    case "variants":
      return lines(raw).map((line) => {
        const [label = "", price = "0", stock = "0"] = line.split("|").map((s) => s.trim());
        return { id: idFrom(label), label, price: Math.max(0, Math.round(Number(price) || 0)), stock: Math.max(0, Math.floor(Number(stock) || 0)) };
      });
    case "sections":
      return raw
        .split(/^##\s+/m)
        .filter((chunk) => chunk.trim())
        .map((chunk) => {
          const [heading, ...body] = chunk.split("\n");
          return { heading: heading.trim(), body: body.join("\n").trim() };
        });
    default:
      return raw.trim();
  }
}

export async function saveDocument(form: FormData) {
  await requireAdmin();
  const kind = String(form.get("_kind"));
  const original = String(form.get("_id"));
  const schema = KINDS[kind];
  if (!schema) redirect("/admin");
  const existing = original === "new" ? null : readDoc<Record<string, unknown>>(kind, original);
  const doc: Record<string, unknown> = { ...existing };
  for (const field of schema.fields) {
    if (field.name === "slug" && existing) continue; // addresses stay stable once created
    doc[field.name] = await readField(field, form);
  }
  let slug = schema.single ?? String(existing?.slug ?? doc.slug ?? "");
  if (!existing && !schema.single) {
    slug = String(doc.slug || doc.name || doc.title || "");
    slug = kind === "coupon" ? slug.toUpperCase().replace(/[^A-Z0-9]/g, "") : idFrom(slug);
    if (!slug || slug === "option" || readDoc(kind, slug)) redirect(`/admin/${kind}/new?error=slug`);
  }
  doc.slug = slug;
  if (kind === "product" && !(doc.variants as unknown[]).length) redirect(`/admin/${kind}/${original}?error=variants`);
  if (kind === "product") doc.includes = (doc.includes as string[]).filter((s) => s !== slug);
  writeDoc(kind, slug, doc);
  revalidatePath("/", "layout");
  redirect(schema.single ? `/admin/${kind}/${slug}?saved=1` : `/admin/${kind}?saved=1`);
}

export async function deleteDocument(form: FormData) {
  await requireAdmin();
  const kind = String(form.get("_kind"));
  if (KINDS[kind] && !KINDS[kind].single && form.get("confirm") === "on") {
    deleteDoc(kind, String(form.get("_id")));
    revalidatePath("/", "layout");
    redirect(`/admin/${kind}?deleted=1`);
  }
  redirect(`/admin/${kind}/${String(form.get("_id"))}?error=confirm`);
}

export async function updateOrderStatus(form: FormData) {
  await requireAdmin();
  setOrderStatus(String(form.get("number")), String(form.get("status")));
  revalidatePath("/admin/orders");
}

export async function moderateReview(form: FormData) {
  await requireAdmin();
  const status = String(form.get("status"));
  if (["approved", "rejected", "pending"].includes(status)) {
    db().prepare("UPDATE reviews SET status = ? WHERE id = ?").run(status, Number(form.get("id")));
  }
  revalidatePath("/", "layout");
}
