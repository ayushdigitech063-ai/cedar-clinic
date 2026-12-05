import { createFileRoute } from "@tanstack/react-router";
import { BlogPost } from "@/components/site/BlogPost";

export const Route = createFileRoute("/signs-you-may-need-root-canal")({
  head: () => ({
    meta: [
      { title: "Signs You May Need a Root Canal (And What to Expect) | Cedar Clinic Kuwait" },
      { name: "description", content: "Persistent tooth pain, lingering sensitivity, or swollen gums? Learn the warning signs that may mean you need a root canal and what to expect at Cedar Clinic Kuwait." },
      { property: "og:title", content: "Signs You May Need a Root Canal (And What to Expect)" },
      { property: "og:description", content: "Learn the warning signs of a root canal and what modern treatment at Cedar Clinic Kuwait looks like." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <BlogPost postKey="rootCanal" categoryKey="dental" />,
});
