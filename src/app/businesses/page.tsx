import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { BusinessesGrid } from "@/components/BusinessesGrid";

export const metadata: Metadata = {
  title: "Our Businesses & Concerns",
  description:
    "Explore Elitebanga Group's five strategic concerns: Elitebanga Food & Beverage (Jomidar), Elitebanga Fashions (Shilpalay), Elitebanga Toiletries Ltd., Global Trade (Looklify), and KoriKhata Tech Ecosystem.",
};

export default function BusinessesPage() {
  return (
    <>
      <PageHeader
        badge="Our Businesses & Concerns"
        breadcrumb="Our Businesses"
        title="Five Specialized Concerns. One Unified Standard."
        description="Each Elitebanga Group concern operates with dedicated sector mastery—backed by shared logistics, ethical sourcing, and real-time multi-tenant financial governance via KoriKhata."
      />
      <BusinessesGrid />
    </>
  );
}
