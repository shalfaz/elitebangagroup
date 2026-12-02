import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { MediaFeed } from "@/components/MediaFeed";

export const metadata: Metadata = {
  title: "News & Media",
  description:
    "Press releases, corporate announcements, and brand stories from Elitebanga Group and its five concerns.",
};

export default function MediaPage() {
  return (
    <>
      <PageHeader
        badge="News & Media"
        breadcrumb="News & Media"
        title="Press Releases, Announcements & Brand Stories"
        description="Stay informed on strategic expansions, product launches, enterprise milestones, and community impact across Elitebanga Group."
        backgroundImage="/images/hero-fashion-trade.jpg"
      />
      <MediaFeed />
    </>
  );
}
