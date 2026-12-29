import Link from "next/link";
import type { Article } from "@/lib/types";
import { formatDate } from "@/lib/curation";
import ArticleImage from "./ArticleImage";

function Score({ article }: { article: Article }) {
  if (article.rating === undefined) return null;
  return (
    <span className="score" aria-label={`Score ${article.rating.toFixed(1)} out of 10`}>
      {article.rating.toFixed(1)}
    </span>
  );
}

function Meta({ article }: { article: Article }) {
  return (
    <span className="meta">
      <span>{article.category}</span>
      <time dateTime={article.date}>{formatDate(article.date)}</time>
      <span>{article.readTime}</span>
    </span>
  );
}

export function HeroCard({ article }: { article: Article }) {
  return (
    <Link href={`/articles/${article.slug}`} className="feature">
      <span className="pic">
        <ArticleImage article={article} priority />
        <Score article={article} />
      </span>
      <span className="txt">
        <h2>{article.title}</h2>
        <span className="dek">{article.dek}</span>
        <Meta article={article} />
      </span>
    </Link>
  );
}

export function ArticleCard({
  article,
  heading: Heading = "h3",
  showMeta = true,
}: {
  article: Article;
  heading?: "h2" | "h3";
  showMeta?: boolean;
}) {
  return (
    <Link href={`/articles/${article.slug}`} className="card">
      <span className="pic">
        <ArticleImage article={article} />
        <Score article={article} />
      </span>
      <Heading>{article.title}</Heading>
      <span className="dek">{article.excerpt}</span>
      {showMeta && <Meta article={article} />}
    </Link>
  );
}
