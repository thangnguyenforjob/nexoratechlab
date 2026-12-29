import type { Article } from "@/lib/types";
import { CATEGORIES, TOPICS, formatDate, getCover } from "@/lib/curation";
import ArticleImage from "./ArticleImage";
import Breadcrumb from "./Breadcrumb";

export default function ArticleHeader({ article }: { article: Article }) {
  const category = CATEGORIES.find((c) => c.name === article.category);
  const topic = TOPICS.find((t) => t.name === article.topic);
  const credit = getCover(article)?.credit;
  return (
    <>
      <header className="wrap art-head">
        <Breadcrumb
          items={[
            ...(category ? [{ label: category.name, href: `/${category.slug}` }] : []),
            ...(topic ? [{ label: topic.name, href: `/topics/${topic.slug}` }] : []),
          ]}
        />
        <h1>{article.title}</h1>
        <p className="lead">{article.dek}</p>
        <p className="by">
          <b>{article.author}</b>
          <time dateTime={article.date}>{formatDate(article.date, "long")}</time>
          <span>{article.readTime}</span>
        </p>
      </header>
      <figure className="wrap art-hero">
        <span className="pic">
          <ArticleImage article={article} priority width={1600} />
        </span>
        {credit && <figcaption>Photo: {credit}</figcaption>}
      </figure>
    </>
  );
}
