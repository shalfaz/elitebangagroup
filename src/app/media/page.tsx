import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { MediaFeed } from "@/components/MediaFeed";

export const metadata: Metadata = {
  title: "News & Media",
  description:
    "Press releases, corporate announcements, and brand stories from Elitebanga Group and its operating concerns.",
};

export default function MediaPage() {
  return (
    <>
      <PageHeader
        badge="News & Media"
        badgeBn="সংবাদ ও মিডিয়া"
        breadcrumb="News & Media"
        breadcrumbBn="সংবাদ ও মিডিয়া"
        title="Press Releases, Announcements & Brand Stories"
        titleBn="প্রেস বিজ্ঞপ্তি, কর্পোরেট ঘোষণা ও ব্র্যান্ড স্টোরি"
        description="Stay informed on strategic expansions, product launches, enterprise milestones, and community impact across Elitebanga Group."
        descriptionBn="এলিটবঙ্গ গ্রুপের ব্যবসায়িক সম্প্রসারণ, নতুন পণ্য উন্মোচন, প্রাতিষ্ঠানিক অর্জন এবং সামাজিক কল্যাণমূলক কার্যক্রমের সর্বশেষ সংবাদ জানুন।"
        backgroundImage="/images/hero-fashion-trade.jpg"
      />
      <MediaFeed />
    </>
  );
}
