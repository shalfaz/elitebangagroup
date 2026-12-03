import type { Metadata } from "next";
import { BusinessesContent } from "@/components/BusinessesContent";

export const metadata: Metadata = {
  title: "Our Businesses & Concerns",
  description:
    "Explore Elitebanga Group's operating subsidiaries: Elitebanga Food & Beverage Ltd. (Jomidar), Elitebanga Fashions Limited (Shilpalay), and Elitebanga Global Trade Limited (Looklify).",
};

export default function BusinessesPage() {
  return <BusinessesContent />;
}
