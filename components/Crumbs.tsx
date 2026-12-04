import Link from "next/link";
import { absolute } from "@/lib/site";
import JsonLd from "./JsonLd";

/** Breadcrumb trail; the last entry is the current page. */
export default function Crumbs({ trail }: { trail: [string, string][] }) {
  const all: [string, string][] = [["/", "Home"], ...trail];
  return (
    <nav aria-label="Breadcrumb" className="wrap">
      <ol className="crumbs">
        {all.map(([href, label], i) => (
          <li key={href}>
            {i === all.length - 1 ? (
              <span aria-current="page">{label}</span>
            ) : (
              <Link href={href}>{label}</Link>
            )}
          </li>
        ))}
      </ol>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map(([href, name], i) => ({ "@type": "ListItem", position: i + 1, name, item: absolute(href) })),
        }}
      />
    </nav>
  );
}
