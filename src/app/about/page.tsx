import type { Metadata } from "next";
import { AboutContent } from "@/components/AboutContent";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover Elitebanga Group's corporate story, vision, mission, core values, executive leadership, and milestones.",
};

export default function AboutPage() {
  return <AboutContent />;
}
