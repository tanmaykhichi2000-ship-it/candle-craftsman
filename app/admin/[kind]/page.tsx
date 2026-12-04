import Link from "next/link";
import { notFound } from "next/navigation";
import { KINDS } from "@/lib/server/admin-schema";
import { requireAdmin } from "@/lib/server/auth";
import { readAll } from "@/lib/server/data";

export default async function List({ params, searchParams }: { params: Promise<{ kind: string }>; searchParams: Promise<{ saved?: string; deleted?: string }> }) {
  await requireAdmin();
  const { kind } = await params;
  const schema = KINDS[kind];
  if (!schema) notFound();
  const { saved, deleted } = await searchParams;
  const docs = readAll<Record<string, string>>(kind);
  return (
    <>
      <header className="admin__head">
        <h1>{schema.label}</h1>
        {!schema.single && (
          <Link href={`/admin/${kind}/new`} className="admin__button">
            Add {schema.singular}
          </Link>
        )}
      </header>
      {saved && <p role="status" className="admin__ok">Saved.</p>}
      {deleted && <p role="status" className="admin__ok">Deleted.</p>}
      <table>
        <tbody>
          {docs.map((d) => (
            <tr key={d.slug}>
              <td>
                <Link href={`/admin/${kind}/${d.slug}`}>{d[schema.title] || d.slug}</Link>
              </td>
              <td className="admin__muted">{d.slug}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
