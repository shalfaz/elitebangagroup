import type { Metadata } from "next";
import { CorporateProfileContent } from "@/components/CorporateProfileContent";

export const metadata: Metadata = {
  title: "Corporate Profile",
  description:
    "Printable executive corporate profile of Elitebanga Group, its operating subsidiaries, flagship brands, and social impact initiatives.",
};

export default function CorporateProfilePage() {
  return <CorporateProfileContent />;
}
