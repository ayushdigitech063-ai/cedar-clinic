import { createFileRoute } from "@tanstack/react-router";
import { BlogPost } from "@/components/site/BlogPost";

const title = "Dental Implants in Salmiya: A Complete Guide | Cedar Clinic";
const description =
  "Everything you need to know about dental implants at Cedar Clinic, Salmiya: the process, healing, costs, alternatives, and aftercare for replacing missing teeth.";

export const Route = createFileRoute("/dental-implants-complete-guide-salmiya")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <BlogPost postKey="implants" categoryKey="dental" />,
});
