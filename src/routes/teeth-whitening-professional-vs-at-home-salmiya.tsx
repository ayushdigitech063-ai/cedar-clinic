import { createFileRoute } from "@tanstack/react-router";
import { BlogPost } from "@/components/site/BlogPost";

const title = "Teeth Whitening in Salmiya: Professional vs At-Home | Cedar Clinic";
const description =
  "Professional vs at-home teeth whitening, explained by Cedar Clinic, Salmiya. What actually works, how long results last, safety, sensitivity, and maintenance tips.";

export const Route = createFileRoute("/teeth-whitening-professional-vs-at-home-salmiya")({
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
  component: () => <BlogPost postKey="whitening" categoryKey="dental" />,
});
