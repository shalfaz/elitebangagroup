import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NEWS_ITEMS, getNewsBySlug } from "@/data/corporate";
import { ArticleReader } from "@/components/ArticleReader";

interface MediaArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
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

async function MediaArticleResolver({ params }: MediaArticlePageProps) {
  const { slug } = await params;
  const article = getNewsBySlug(slug);

  if (!article) {
    notFound();
  }

  const related = NEWS_ITEMS.filter((item) => item.slug !== slug).slice(0, 2);

  return <ArticleReader article={article} related={related} />;
}

function MediaArticleSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading article">
      <section className="border-b border-slate-200 bg-[#0B2240] py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-4 h-4 w-48 animate-pulse rounded bg-white/15" />
          <div className="h-9 w-4/5 animate-pulse rounded-lg bg-white/15" />
        </div>
      </section>
      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl space-y-4 px-4 sm:px-6 lg:px-8">
          <div className="h-5 w-full animate-pulse rounded bg-slate-100" />
          <div className="h-5 w-11/12 animate-pulse rounded bg-slate-100" />
          <div className="h-5 w-4/5 animate-pulse rounded bg-slate-100" />
        </div>
      </section>
    </div>
  );
}

export default function MediaArticlePage({ params }: MediaArticlePageProps) {
  return (
    <Suspense fallback={<MediaArticleSkeleton />}>
      <MediaArticleResolver params={params} />
    </Suspense>
  );
}
