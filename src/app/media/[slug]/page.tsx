import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NEWS_ITEMS, getNewsBySlug } from "@/data/corporate";
import { ArticleReader } from "@/components/ArticleReader";

interface MediaArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return NEWS_ITEMS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: MediaArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getNewsBySlug(slug);
  if (!article) {
    return { title: "Article Not Found" };
  }
  return {
    title: article.title,
    description: article.summary,
  };
}

export default async function MediaArticlePage({
  params,
}: MediaArticlePageProps) {
  const { slug } = await params;
  const article = getNewsBySlug(slug);

  if (!article) {
    notFound();
  }

  const related = NEWS_ITEMS.filter((item) => item.slug !== slug).slice(0, 2);

  return <ArticleReader article={article} related={related} />;
}
