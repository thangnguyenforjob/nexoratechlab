import type { Article } from "@/lib/types";
import { CONTAIN, FOCUS, getCover, sizedSrc } from "@/lib/curation";
import PlaceholderImage from "./PlaceholderImage";

export default function ArticleImage({
  article,
  priority = false,
  width = 900,
  decorative = false,
}: {
  article: Article;
  priority?: boolean;
  width?: number;
  decorative?: boolean;
}) {
  const cover = getCover(article);
  if (!cover) return <PlaceholderImage gradient={article.gradient} emoji={article.emoji} />;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={sizedSrc(cover.src, width)}
      alt={decorative ? "" : cover.alt}
      className={CONTAIN.includes(article.slug) ? "contain" : undefined}
      style={FOCUS[article.slug] ? { objectPosition: FOCUS[article.slug] } : undefined}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}
