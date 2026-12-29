import type { Article } from "@/lib/types";
import { getAllArticles } from "@/data/articles";
import { ArticleCard } from "./ArticleCard";

export function Sources({ article }: { article: Article }) {
  if (article.sources.length === 0) return null;
  return (
    <div className="sources">
      <h2>Sources</h2>
      <ul>
        {article.sources.map((source) => (
          <li key={source.url}>
            <a href={source.url} target="_blank" rel="noopener noreferrer">
              {source.title}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Same topic first, then the newest of everything else.
export function KeepReading({ article }: { article: Article }) {
  const others = getAllArticles().filter((a) => a.slug !== article.slug);
  const related = [
    ...others.filter((a) => a.topic === article.topic),
    ...others.filter((a) => a.topic !== article.topic),
  ].slice(0, 3);
  return (
    <section className="blush">
      <div className="wrap">
        <h2 className="big">
          Keep <em>reading.</em>
        </h2>
        <div className="cards">
          {related.map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </div>
      </div>
    </section>
  );
}
