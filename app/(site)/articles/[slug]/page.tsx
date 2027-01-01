import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleText } from "@/components/ArticleText";
import { ClosingCta } from "@/components/ClosingCta";
import { FaqAccordion } from "@/components/FaqAccordion";
import { GutterPiece } from "@/components/GutterPiece";
import { JsonLd } from "@/components/JsonLd";
import { articles } from "@/lib/articles";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) return {};
  return pageMetadata({
    title: article.title,
    description: article.description,
    path: `/articles/${article.slug}`,
  });
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();
  const faqs = article.faqs.map((faq, index) => ({ ...faq, sortOrder: index + 1 }));

  return (
    <>
      <JsonLd data={articleJsonLd(article)} />
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Articles", path: "/articles" },
          { name: article.title, path: `/articles/${article.slug}` },
        ])}
      />
      <article>
        <section className="relative overflow-x-clip band-peri-light">
          <GutterPiece side="right" color="#19B8A6" rotate={16} edges={{ top: "tab", right: "flat", bottom: "blank", left: "tab" }} />
          <div className="mx-auto max-w-6xl px-5 py-16">
            <p className="sticker sticker-coral" style={{ transform: "rotate(-2deg)" }}>
              <Link href="/articles">Articles</Link>
            </p>
            <h1 className="type-page mt-4 max-w-3xl">{article.title}</h1>
            <p className="mt-5 max-w-2xl text-base font-semibold leading-7 text-ink">
              <ArticleText text={article.answer} />
            </p>
          </div>
        </section>
        <div className="band-paper">
          <div className="mx-auto max-w-3xl px-5 py-16">
            {article.body.map((block, index) => {
              if ("heading" in block) {
                return (
                  <h2 key={index} className="type-sub mt-10 first:mt-0">
                    {block.heading}
                  </h2>
                );
              }
              if ("list" in block) {
                return (
                  <ul key={index} className="mt-4 list-disc space-y-2 pl-5 leading-7 text-ink">
                    {block.list.map((item) => (
                      <li key={item}>
                        <ArticleText text={item} />
                      </li>
                    ))}
                  </ul>
                );
              }
              return (
                <p key={index} className="mt-4 leading-7 text-ink first:mt-0">
                  <ArticleText text={block.text} />
                </p>
              );
            })}
          </div>
        </div>
        <section className="band-cream py-16">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="type-sub text-center">FAQ</h2>
            <div className="mt-8">
              <FaqAccordion faqs={faqs} />
            </div>
            <p className="mx-auto mt-10 max-w-3xl text-center font-semibold leading-7 text-ink">
              <ArticleText text={article.closing} />
            </p>
          </div>
        </section>
      </article>
      <ClosingCta />
    </>
  );
}
