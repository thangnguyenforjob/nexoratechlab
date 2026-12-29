import { getAllArticles } from "@/data/articles";
import { formatDate, getCover, sizedSrc } from "@/lib/curation";

export const dynamic = "force-static";

export type SearchEntry = {
  href: string;
  title: string;
  text: string;
  image: string;
  score: string;
  date: string;
};

export function GET() {
  const entries: SearchEntry[] = getAllArticles().map((a) => ({
    href: `/articles/${a.slug}`,
    title: a.title,
    text: `${a.excerpt} ${a.category} ${a.topic}`,
    image: sizedSrc(getCover(a)?.src ?? "", 200),
    score: a.rating?.toFixed(1) ?? "",
    date: formatDate(a.date),
  }));
  return Response.json(entries);
}
