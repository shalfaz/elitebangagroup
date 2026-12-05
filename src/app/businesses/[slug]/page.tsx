import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SUBSIDIARIES, getSubsidiaryBySlug } from "@/data/corporate";
import { SubsidiaryDetailContent } from "@/components/SubsidiaryDetailContent";

interface SubsidiaryPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SUBSIDIARIES.map((sub) => ({ slug: sub.slug }));
}

export async function generateMetadata({
  params,
}: SubsidiaryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const subsidiary = getSubsidiaryBySlug(slug);
  if (!subsidiary) {
    return { title: "Subsidiary Not Found" };
  }
  return {
    title: subsidiary.companyName,
    description: subsidiary.companyTagline,
  };
}

async function SubsidiaryDetailResolver({
  params,
}: SubsidiaryPageProps) {
  const { slug } = await params;
  const subsidiary = getSubsidiaryBySlug(slug);

  if (!subsidiary) {
    notFound();
  }

  const otherSubsidiaries = SUBSIDIARIES.filter((s) => s.slug !== slug);

  return (
    <SubsidiaryDetailContent
      subsidiary={subsidiary}
      otherSubsidiaries={otherSubsidiaries}
    />
  );
}

function SubsidiaryDetailSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading subsidiary profile">
      <section className="border-b border-slate-200 bg-[#0B2240] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 h-4 w-56 animate-pulse rounded bg-white/15" />
          <div className="h-4 w-40 animate-pulse rounded bg-white/15" />
        </div>
      </section>
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <div className="aspect-[16/10] min-h-[176px] w-full animate-pulse rounded-2xl border border-slate-200 bg-[#F4F7FA] sm:min-h-[220px]" />
            </div>
            <div className="space-y-4 lg:col-span-8">
              <div className="h-6 w-48 animate-pulse rounded-full bg-slate-200" />
              <div className="h-10 w-3/4 animate-pulse rounded-lg bg-slate-200" />
              <div className="h-5 w-2/3 animate-pulse rounded bg-slate-100" />
              <div className="h-28 w-full animate-pulse rounded-xl bg-slate-100" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function SubsidiaryDetailPage({ params }: SubsidiaryPageProps) {
  return (
    <Suspense fallback={<SubsidiaryDetailSkeleton />}>
      <SubsidiaryDetailResolver params={params} />
    </Suspense>
  );
}
