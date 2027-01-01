import Link from "next/link";
import { ClosingCta } from "@/components/ClosingCta";
import { GutterPiece } from "@/components/GutterPiece";
import { JsonLd } from "@/components/JsonLd";
import { articles } from "@/lib/articles";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Articles",
  description:
    "Answers from Jvish to questions about planning events in Kuala Lumpur and across Malaysia.",
  path: "/articles",
});

export default function ArticlesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Articles", path: "/articles" },
        ])}
      />
      <section className="relative overflow-x-clip band-peri-light">
        <GutterPiece side="right" color="#FF8C42" rotate={14} edges={{ top: "tab", right: "flat", bottom: "blank", left: "tab" }} />
        <div className="mx-auto max-w-6xl px-5 py-16">
          <p className="sticker sticker-orange" style={{ transform: "rotate(-2deg)" }}>Articles</p>
          <h1 className="type-page mt-4 max-w-3xl">
            Questions event buyers <span className="marker">ask.</span>
          </h1>
        </div>
      </section>
      <section className="band-paper py-16">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 pr-8 md:grid-cols-2">
          {articles.map((article, index) => (
            <Link
              key={article.slug}
              href={`/articles/${article.slug}`}
              className="puzzle-card block px-6 py-6"
              style={{ ["--tab" as string]: ["#19b8a6", "#ff8c42", "#bfc5ff", "#f2481d"][index % 4] }}
            >
              <h2 className="type-card">{article.title}</h2>
              <p className="mt-3 text-sm leading-6 text-ink">{article.description}</p>
              <p className="mt-4 text-sm font-extrabold underline underline-offset-4">Read the article</p>
            </Link>
          ))}
        </div>
      </section>
      <ClosingCta />
    </>
  );
}
