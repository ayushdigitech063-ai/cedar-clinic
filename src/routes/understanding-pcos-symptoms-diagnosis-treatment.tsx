import { createFileRoute } from "@tanstack/react-router";
import { BlogPost } from "@/components/site/BlogPost";

export const Route = createFileRoute("/understanding-pcos-symptoms-diagnosis-treatment")({
  head: () => ({
    meta: [
      { title: "PCOS Symptoms, Diagnosis, and Treatment Options | Cedar Clinic" },
      { name: "description", content: "PCOS affects millions of women and often goes undiagnosed for years. Learn the key symptoms, how it's diagnosed, and what treatment options actually help." },
      { property: "og:title", content: "Understanding PCOS: Symptoms, Diagnosis, and Treatment Options" },
      { property: "og:description", content: "Learn the key PCOS symptoms, how it's diagnosed, and which treatment options actually help, from Cedar Clinic's gynecology team in Kuwait." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <BlogPost postKey="pcos" categoryKey="gynecology" />,
});
