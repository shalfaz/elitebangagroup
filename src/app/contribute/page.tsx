import type { Metadata } from "next";
import { ContributeContent } from "@/components/ContributeContent";

export const metadata: Metadata = {
  title: "What We Contribute",
  description:
    "Explore Elitebanga Group's three core CSR pillars: Community (One World Hands), Sustainability & Environment, and Workplace Safety & Wellbeing.",
};

export default function ContributePage() {
  return <ContributeContent />;
}
