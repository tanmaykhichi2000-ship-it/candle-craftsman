import Link from "next/link";
import { notFound } from "next/navigation";
import { KINDS, type Field } from "@/lib/server/admin-schema";
import { requireAdmin } from "@/lib/server/auth";
import { readDoc } from "@/lib/server/data";
import type { Section, Variant } from "@/lib/types";
import { deleteDocument, saveDocument } from "../../actions";

const ERRORS: Record<string, string> = {
  slug: "That web address is empty or already in use.",
  variants: "Add at least one size with a price.",
  confirm: "Tick the box to confirm deleting.",
};

function Control({ field, value, locked }: { field: Field; value: unknown; locked: boolean }) {
  const name = field.name;
  switch (field.type) {
    case "bool":
      return <input type="checkbox" name={name} defaultChecked={Boolean(value)} />;
    case "number":
      return <input type="number" name={name} min={0} defaultValue={Number(value ?? 0)} />;
    case "date":
      return <input type="date" name={name} defaultValue={String(value ?? new Date().toISOString().slice(0, 10))} />;
    case "textarea":
      return <textarea name={name} rows={name === "body" ? 14 : 4} defaultValue={String(value ?? "")} />;
    case "select":
      return (
        <select name={name} defaultValue={String(value ?? "")}>
          {field.options!().map(([v, label]) => (
            <option key={v} value={v}>
              {label}
            </option>
          ))}
        </select>
      );
    case "multi": {
      const chosen = new Set((value as string[]) ?? []);
      return (
        <span className="admin__multi">
          {field.options!().map(([v, label]) => (
            <label key={v}>
              <input type="checkbox" name={name} value={v} defaultChecked={chosen.has(v)} /> {label}
            </label>
          ))}
        </span>
      );
    }
    case "image":
      return (
        <>
          <input type="text" name={name} defaultValue={String(value ?? "")} />
          <input type="file" name={`upload:${name}`} accept="image/jpeg,image/png,image/webp,image/avif,image/svg+xml" />
        </>
      );
    case "video":
      return (
        <>
          <input type="text" name={name} defaultValue={String(value ?? "")} />
          <input type="file" name={`upload:${name}`} accept="video/mp4,video/webm" />
          {value ? <video src={String(value)} controls muted preload="metadata" className="admin__video" /> : null}
        </>
      );
    case "images":
      return (
        <>
          <textarea name={name} rows={4} defaultValue={((value as string[]) ?? []).join("\n")} />
          <input type="file" name={`upload:${name}`} accept="image/jpeg,image/png,image/webp,image/avif" multiple />
        </>
      );
    case "variants":
      return <textarea name={name} rows={4} defaultValue={((value as Variant[]) ?? []).map((v) => `${v.label} | ${v.price} | ${v.stock}`).join("\n")} />;
    case "sections":
      return <textarea name={name} rows={14} defaultValue={((value as Section[]) ?? []).map((s) => `## ${s.heading}\n${s.body}`).join("\n\n")} />;
    default:
      return <input type="text" name={name} defaultValue={String(value ?? "")} readOnly={locked} />;
  }
}

export default async function Edit({ params, searchParams }: { params: Promise<{ kind: string; id: string }>; searchParams: Promise<{ saved?: string; error?: string }> }) {
  await requireAdmin();
  const { kind, id } = await params;
  const schema = KINDS[kind];
  if (!schema) notFound();
  const isNew = id === "new" && !schema.single;
  const doc = isNew ? null : readDoc<Record<string, unknown>>(kind, id);
  if (!isNew && !doc) notFound();
  const { saved, error } = await searchParams;
  const defaults: Record<string, unknown> = isNew ? { published: true, active: true } : doc!;

  return (
    <>
      <header className="admin__head">
        <h1>{isNew ? `New ${schema.singular}` : schema.single ? schema.label : String(doc![schema.title] || id)}</h1>
        {!schema.single && <Link href={`/admin/${kind}`}>Back to {schema.label.toLowerCase()}</Link>}
      </header>
      {saved && <p role="status" className="admin__ok">Saved. The store is updated.</p>}
      {error && <p role="alert" className="admin__warn">{ERRORS[error] ?? "Could not save."}</p>}
      <form action={saveDocument} className="admin__form">
        <input type="hidden" name="_kind" value={kind} />
        <input type="hidden" name="_id" value={id} />
        {schema.fields.map((field) => (
          <label key={field.name} className={`admin__field admin__field--${field.type}`}>
            <span>{field.label}</span>
            <Control field={field} value={defaults[field.name]} locked={!isNew && field.name === "slug"} />
            {field.help && <small>{field.help}</small>}
          </label>
        ))}
        <button type="submit" className="admin__button">
          Save
        </button>
      </form>
      {!isNew && !schema.single && (
        <form action={deleteDocument} className="admin__delete">
          <input type="hidden" name="_kind" value={kind} />
          <input type="hidden" name="_id" value={id} />
          <label>
            <input type="checkbox" name="confirm" /> Delete this {schema.singular} permanently
          </label>
          <button type="submit">Delete</button>
        </form>
      )}
    </>
  );
}
