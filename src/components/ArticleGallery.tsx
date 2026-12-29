import type { Article } from "@/lib/types";

export default function ArticleGallery({ article }: { article: Article }) {
  return (article.images ?? []).slice(1).map((image) => (
    <figure className="inline-photo" key={image.src}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
      <figcaption>
        {image.alt} — Photo: {image.credit}
      </figcaption>
    </figure>
  ));
}
