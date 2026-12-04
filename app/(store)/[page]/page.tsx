import Link from "next/link";
import { notFound } from "next/navigation";
import Crumbs from "@/components/Crumbs";
import PageIntro from "@/components/PageIntro";
import { Paragraphs } from "@/components/Text";
import { getPage } from "@/lib/server/data";
import { pageMeta } from "@/lib/server/page-meta";
import "@/styles/pages.css";

/* FAQ, policies, and any further page added in the admin panel. */
export async function generateMetadata({ params }: PageProps<"/[page]">) {
  return pageMeta((await params).page);
}

export default async function SimplePage({ params }: PageProps<"/[page]">) {
  const { page: slug } = await params;
  const page = await getPage(slug);
  if (!page) notFound();
  return (
    <>
      <Crumbs trail={[[`/${slug}`, page.title]]} />
      <PageIntro title={page.title} intro={page.intro} />
      <div className="wrap narrow prosepage prosepage--followed">
        {page.sections.map((s) =>
          slug === "faq" ? (
            <details key={s.heading} className="accordion">
              <summary>{s.heading}</summary>
              <div>
                <Paragraphs text={s.body} />
              </div>
            </details>
          ) : (
            <section key={s.heading} className="prose">
              <h2>{s.heading}</h2>
              <Paragraphs text={s.body} />
            </section>
          ),
        )}
      </div>
      <p className="wrap pagecta pagecta--help">
        {slug === "faq" ? "Didn’t find your answer?" : "Still have a question?"}{" "}
        {slug !== "faq" && (
          <>
            <Link href="/faq">Read the FAQ</Link> or{" "}
          </>
        )}
        <Link href="/contact">contact us</Link>.
      </p>
    </>
  );
}
