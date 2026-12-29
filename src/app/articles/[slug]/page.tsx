import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllArticles, getArticleBySlug } from "@/data/articles";
import ArticleCta from "@/components/ArticleCta";
import { KeepReading, Sources } from "@/components/ArticleFooter";
import ArticleGallery from "@/components/ArticleGallery";
import ArticleHeader from "@/components/ArticleHeader";
import ProsCons from "@/components/ProsCons";
import RatingBadge from "@/components/RatingBadge";
import Toc from "@/components/Toc";
import { getCover } from "@/lib/curation";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article not found" };
  const image = getCover(article)?.src;
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/articles/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      url: `/articles/${article.slug}`,
      publishedTime: article.date,
      authors: [article.author],
      images: image ? [{ url: image }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: image ? [image] : undefined,
    },
  };
}

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const toc = article.content.flatMap((s) => (s.heading ? [{ id: slugify(s.heading), label: s.heading }] : []));

  return (
    <>
      <article>
        <ArticleHeader article={article} />
        <div className="wrap art">
          <aside className="side">
            <div>
              {article.rating !== undefined && <RatingBadge rating={article.rating} />}
              {article.cta && (
                <div className="buy">
                  <ArticleCta {...article.cta} />
                </div>
              )}
              {toc.length > 1 && <Toc items={toc} />}
            </div>
          </aside>
          <div className="body">
            <div className="prose">
              {article.content.map((section, i) => (
                <div key={i}>
                  {section.heading && <h2 id={slugify(section.heading)}>{section.heading}</h2>}
                  {section.image && (
                    <figure>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={section.image.src} alt={section.image.alt} loading="lazy" decoding="async" />
                      <figcaption>
                        {section.image.alt} — Photo: {section.image.credit}
                      </figcaption>
                    </figure>
                  )}
                  {section.body.map((paragraph, j) => (
                    <p key={j}>{paragraph}</p>
                  ))}
                </div>
              ))}
            </div>
            <ArticleGallery article={article} />
            {article.pros && article.cons && <ProsCons pros={article.pros} cons={article.cons} />}
            {article.cta && (
              <div className="end-cta">
                <h2>Ready to take a look?</h2>
                <ArticleCta {...article.cta} />
              </div>
            )}
            <Sources article={article} />
          </div>
        </div>
      </article>
      <KeepReading article={article} />
    </>
  );
}
