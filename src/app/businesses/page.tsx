import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ConcernCardsGrid } from "@/components/ConcernCardsGrid";

export const metadata: Metadata = {
  title: "Our Businesses & Concerns",
  description:
    "Explore Elitebanga Group's operating subsidiaries: Elitebanga Food & Beverage Ltd. (Jomidar), Elitebanga Fashions Limited (Shilpalay), and Elitebanga Global Trade Limited (Looklify).",
};

export default function BusinessesPage() {
  return (
    <>
      <PageHeader
        badge="Our Businesses & Concerns"
        breadcrumb="Our Businesses"
        title="Diversified Subsidiaries Built on Quality & Trust"
        description="Select any Elitebanga Group operating subsidiary below to explore its corporate overview, operational focus, and flagship brand."
        backgroundImage="/images/hero-fmcg.jpg"
      />

      {/* Operating Subsidiaries — Logo-First Interactive Concern Cards */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <span className="corporate-badge-gold">Operating Subsidiaries</span>
            <h2 className="mt-3 font-heading text-2xl font-extrabold text-[#0B2240] sm:text-3xl">
              Our Core Business Concerns
            </h2>
          </div>

          <ConcernCardsGrid />
        </div>
      </section>
    </>
  );
}
