import type { Metadata } from "next";
import { ContactPageContent } from "@/components/ContactPageContent";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Elitebanga Group Corporate House in Dhaka, Bangladesh for general inquiries, partnerships, and distribution.",
};

export default function ContactPage() {
  return <ContactPageContent />;
}
