import Link from "next/link";
import type { Article } from "@/lib/types";
import { TOPICS } from "@/lib/curation";
import { ArticleCard, HeroCard } from "./ArticleCard";
import SortableGrid from "./SortableGrid";

export default function Listing({
  heading,
  intro,
  articles,
  topic,
  sortable = false,
}: {
  heading: string[];
  intro: string;
  articles: Article[];
  topic?: string;
  sortable?: boolean;
}) {
  const [lead, ...rest] = articles;
  return (
    <section className="wrap listing">
      <div className="list-head">
        <h1>
          {heading[0]} <em>{heading[1]}</em>
        </h1>
        <p className="lead">{intro}</p>
        <nav className="chips" aria-label="Topics">
          {TOPICS.map((t) => (
            <Link key={t.slug} href={`/topics/${t.slug}`} aria-current={t.slug === topic ? "page" : undefined}>
              {t.name}
            </Link>
          ))}
        </nav>
      </div>
      {lead ? <HeroCard article={lead} /> : <p className="lead">Nothing here yet. Try another topic.</p>}
      {rest.length > 0 &&
        (sortable ? (
          <SortableGrid
            items={rest.map((a) => ({
              slug: a.slug,
              rating: a.rating ?? 0,
              card: <ArticleCard article={a} heading="h2" />,
            }))}
          />
        ) : (
          <div className="cards">
            {rest.map((a) => (
              <ArticleCard key={a.slug} article={a} heading="h2" />
            ))}
          </div>
        ))}
    </section>
  );
}
