import "server-only";
import type { Metadata } from "next";
import { getPage } from "./data";

export async function pageMeta(slug: string, path = `/${slug}`): Promise<Metadata> {
  const page = await getPage(slug);
  if (!page) return {};
  // placeholder brackets are editing aids, not search copy
  const description = (page.seoDescription || page.intro).replace(/\[[^\]]*\]/g, "").trim();
  return { title: page.title, description: description || undefined, alternates: { canonical: path } };
}
