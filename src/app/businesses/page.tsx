import type { Metadata } from "next";
import { BusinessesContent } from "@/components/BusinessesContent";

export const metadata: Metadata = {
  title: "Our Businesses & Concerns",
  description:
    "Explore Elitebanga Group's five operating subsidiaries across Food & Beverage, Artisanal Fashion, Global Trade, Media & Communications, and Restaurant Franchising.",
};

export default function BusinessesPage() {
  return <BusinessesContent />;
}
