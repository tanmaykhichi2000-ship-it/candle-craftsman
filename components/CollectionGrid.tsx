import Link from "next/link";
import type { Collection } from "@/lib/types";
import Picture from "./Picture";
import Text from "./Text";
import "@/styles/collections.css";

export default function CollectionGrid({ collections, heading = "h3" }: { collections: Collection[]; heading?: "h2" | "h3" }) {
  const Heading = heading;
  return (
    <ul className="mosaic wrap">
      {collections.map((c) => (
        <li key={c.slug}>
          <Link href={`/collections/${c.slug}`}>
            <Picture src={c.image} alt="" sizes="(max-width: 700px) 50vw, 440px" />
            <Heading>{c.name}</Heading>
            <p>
              <Text>{c.intro}</Text>
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
