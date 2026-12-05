import type { Metadata } from "next";
import { BusinessesContent } from "@/components/BusinessesContent";

export const metadata: Metadata = {
  title: "Our Businesses & Concerns",
  description:
    "Explore Elitebanga Group's operating subsidiaries: Elitebanga Food & Beverage Ltd., Elitebanga Fashions Limited, and Elitebanga Global Trade Limited.",
};

export default function BusinessesPage() {
  return <BusinessesContent />;
}
