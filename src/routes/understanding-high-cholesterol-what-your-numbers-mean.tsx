import { createFileRoute } from "@tanstack/react-router";
import { BlogPost } from "@/components/site/BlogPost";

export const Route = createFileRoute("/understanding-high-cholesterol-what-your-numbers-mean")({
  head: () => ({
    meta: [
      { title: "Understanding High Cholesterol: What Your Numbers Actually Mean | Cedar Clinic" },
      { name: "description", content: "High cholesterol has no symptoms until it's a problem. Learn what your cholesterol numbers mean, what raises your risk, and how it's treated." },
      { property: "og:title", content: "Understanding High Cholesterol: What Your Numbers Actually Mean" },
      { property: "og:description", content: "What LDL, HDL, and triglycerides actually mean, what raises your risk, and how high cholesterol is treated at Cedar Clinic Kuwait." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <BlogPost postKey="cholesterol" categoryKey="internal" />,
});
