import type { Metadata } from "next";
import { CareersContent } from "@/components/CareersContent";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Explore open roles, corporate culture, and career pathways across Elitebanga Group's operating concerns.",
};

export default function CareersPage() {
  return <CareersContent />;
}
