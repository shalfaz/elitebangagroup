import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SUBSIDIARIES, getSubsidiaryBySlug } from "@/data/corporate";
import { SubsidiaryDetailContent } from "@/components/SubsidiaryDetailContent";

interface SubsidiaryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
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
    title: `${subsidiary.companyName} (${subsidiary.brand.name})`,
    description: subsidiary.companyTagline,
  };
}

export default async function SubsidiaryDetailPage({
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
