import { createFileRoute } from "@tanstack/react-router";
import { BlogPost } from "@/components/site/BlogPost";
import photo from "@/assets/dr-bouhadiba-blog.png.asset.json";

const title = "Dr. Mohamed Bouhadiba | OB/GYN & IVF Consultant in Salmiya | Cedar Clinic";
const description =
  "Meet Dr. Mohamed Bouhadiba, Obstetrics & Gynecology Consultant at Cedar Clinic, Salmiya. Expert care in pregnancy, gynecological surgery, fertility, and IVF.";
const image = `https://cedarclinic.net${photo.url}`;

export const Route = createFileRoute("/dr-mohamed-bouhadiba-obstetrics-gynecology-salmiya")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { property: "og:image", content: image },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: image },
    ],
  }),
  component: () => (
    <BlogPost
      postKey="bouhadiba"
      categoryKey="gynecology"
      image={photo.url}
      imageAlt="Dr. Mohamed Bouhadiba, Obstetrics and Gynecology Consultant at Cedar Clinic, Salmiya"
    />
  ),
});
