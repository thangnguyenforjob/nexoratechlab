import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllArticles } from "@/data/articles";
import Listing from "@/components/Listing";
import { TOPICS } from "@/lib/curation";

type Props = { params: Promise<{ topic: string }> };

function getIntro(name: string) {
  const label = name === "AI Software" ? "AI software" : name.toLowerCase();
  return `Every review, guide, and news story we've published about ${label}.`;
}

export function generateStaticParams() {
  return TOPICS.map((t) => ({ topic: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { topic } = await params;
  const info = TOPICS.find((t) => t.slug === topic);
  if (!info) return { title: "Page not found" };
  const title = `${info.name}: Reviews, Guides & News`;
  const description = getIntro(info.name);
  return {
    title,
    description,
    alternates: { canonical: `/topics/${info.slug}` },
    openGraph: { title, description, url: `/topics/${info.slug}` },
  };
}

export default async function TopicPage({ params }: Props) {
  const { topic } = await params;
  const info = TOPICS.find((t) => t.slug === topic);
  if (!info) notFound();
  return (
    <Listing
      heading={[`${info.name},`, "covered."]}
      intro={getIntro(info.name)}
      articles={getAllArticles().filter((a) => a.topic === info.name)}
      topic={info.slug}
    />
  );
}
