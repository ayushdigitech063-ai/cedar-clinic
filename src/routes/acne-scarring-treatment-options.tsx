import { createFileRoute } from "@tanstack/react-router";
import { BlogPost } from "@/components/site/BlogPost";

export const Route = createFileRoute("/acne-scarring-treatment-options")({
  head: () => ({
    meta: [
      { title: "Acne Scarring Treatment in Kuwait: What Actually Works | Cedar Clinic" },
      { name: "description", content: "Acne scars don't have to be permanent. Learn which treatments dermatologists actually recommend, what results to expect, and how to choose the right option at Cedar Clinic." },
      { property: "og:title", content: "Acne Scarring: Treatment Options That Actually Work" },
      { property: "og:description", content: "Acne scars don't have to be permanent. Learn which treatments dermatologists actually recommend and what results to expect at Cedar Clinic Kuwait." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <BlogPost postKey="acneScars" categoryKey="dermatology" />,
});
