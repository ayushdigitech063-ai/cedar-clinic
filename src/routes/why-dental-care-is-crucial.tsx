import { createFileRoute } from "@tanstack/react-router";
import { BlogPost } from "@/components/site/BlogPost";

export const Route = createFileRoute("/why-dental-care-is-crucial")({
  head: () => ({
    meta: [
      { title: "Why Regular Dental Care Is Crucial for Our Health | Cedar Clinic Kuwait" },
      { name: "description", content: "Regular dental care protects far more than your smile. Learn how routine checkups at Cedar Clinic Kuwait safeguard your heart, gums, and overall health." },
      { property: "og:title", content: "Why Regular Dental Care Is Crucial for Our Health" },
      { property: "og:description", content: "How consistent dental checkups protect your heart, gums, and overall wellbeing." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <BlogPost postKey="whyDental" categoryKey="dental" />,
});
