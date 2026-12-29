import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllArticles } from "@/data/articles";
import Listing from "@/components/Listing";
import { CATEGORIES } from "@/lib/curation";

type Props = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const info = CATEGORIES.find((c) => c.slug === category);
  if (!info) return { title: "Page not found" };
  return {
    title: info.title,
    description: info.intro,
    alternates: { canonical: `/${info.slug}` },
    openGraph: { title: info.title, description: info.intro, url: `/${info.slug}` },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const info = CATEGORIES.find((c) => c.slug === category);
  if (!info) notFound();
  return (
    <Listing
      heading={info.heading}
      intro={info.intro}
      articles={getAllArticles().filter((a) => a.category === info.name)}
      sortable={info.slug === "reviews"}
    />
  );
}
