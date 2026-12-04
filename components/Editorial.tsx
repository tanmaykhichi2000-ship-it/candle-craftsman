import type { Page } from "@/lib/types";
import PageIntro from "./PageIntro";
import Picture from "./Picture";
import Text, { Paragraphs } from "./Text";
import "@/styles/pages.css";

/** Title, one wide photograph, then plain editorial rows. Used by Our Story and Our Craft. */
export default function Editorial({ page }: { page: Page }) {
  return (
    <>
      <PageIntro title={page.title} intro={page.intro} />
      {page.image && (
        <div className="wrap">
          <Picture src={page.image} alt={page.title} sizes="100vw" className="banner" preload />
        </div>
      )}
      <div className="wrap editorial">
        {page.sections.map((s) => (
          <section key={s.heading} className="editorial__row">
            <h2>
              <Text>{s.heading}</Text>
            </h2>
            <div className="prose">
              <Paragraphs text={s.body} />
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
