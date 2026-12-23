import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { supabase } from "@/integrations/supabase/client";

const BASE_URL = "https://cedarclinic.net";

interface SitemapEntry {
  path: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

const entries: SitemapEntry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/dental", changefreq: "monthly", priority: "0.9" },
  { path: "/dermatology", changefreq: "monthly", priority: "0.9" },
  { path: "/internal-medicine", changefreq: "monthly", priority: "0.9" },
  { path: "/gynecology", changefreq: "monthly", priority: "0.9" },
  { path: "/cardiology", changefreq: "monthly", priority: "0.9" },
  { path: "/doctors", changefreq: "monthly", priority: "0.8" },
  { path: "/book", changefreq: "monthly", priority: "0.8" },
  { path: "/contact", changefreq: "monthly", priority: "0.7" },
  { path: "/blog", changefreq: "weekly", priority: "0.7" },
  { path: "/why-dental-care-is-crucial", changefreq: "yearly", priority: "0.6" },
  { path: "/signs-you-may-need-root-canal", changefreq: "yearly", priority: "0.6" },
  { path: "/acne-scarring-treatment-options", changefreq: "yearly", priority: "0.6" },
  { path: "/understanding-pcos-symptoms-diagnosis-treatment", changefreq: "yearly", priority: "0.6" },
  { path: "/dr-mohamed-bouhadiba-obstetrics-gynecology-salmiya", changefreq: "yearly", priority: "0.6" },
  { path: "/dental-implants-complete-guide-salmiya", changefreq: "yearly", priority: "0.6" },
  { path: "/teeth-whitening-professional-vs-at-home-salmiya", changefreq: "yearly", priority: "0.6" },
  { path: "/understanding-high-cholesterol-what-your-numbers-mean", changefreq: "yearly", priority: "0.6" },

];


export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        let dynamicEntries: SitemapEntry[] = [];
        try {
          const { data } = await supabase
            .from("services")
            .select("slug")
            .not("slug", "is", null);

          if (data) {
            const existingPaths = new Set(entries.map((e) => e.path));
            dynamicEntries = data
              .map((row) => String(row.slug ?? "").trim().replace(/^\/+/, ""))
              .filter((slug) => Boolean(slug) && !slug.startsWith("__cat_"))
              .map((slug) => `/services/dental/${slug}`)
              .filter((path) => !existingPaths.has(path))
              .map((path) => ({ path, changefreq: "monthly" as const, priority: "0.8" }));
          }
        } catch {
          // Fall back to static entries if Supabase is unreachable
        }

        const allEntries = [...entries, ...dynamicEntries];
        const urls = allEntries.map((e) =>
          [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
