import { createFileRoute, Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { PageHero } from "@/components/site/PageHero";
import { ScrollReveal } from "@/components/site/ScrollReveal";
import { ArrowUpRight } from "lucide-react";


export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog | Cedar Clinic Kuwait" },
      { name: "description", content: "Tips and insights on dental care, dermatology, and wellness from Cedar Clinic Kuwait." },
      { property: "og:title", content: "Blog | Cedar Clinic Kuwait" },
      { property: "og:description", content: "Tips and insights on dental care, dermatology, and wellness from Cedar Clinic Kuwait." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

const posts = [
  { to: "/dr-mohamed-bouhadiba-obstetrics-gynecology-salmiya", catKey: "gynecology", key: "bouhadiba" },
  { to: "/teeth-whitening-professional-vs-at-home-salmiya", catKey: "dental", key: "whitening" },
  { to: "/dental-implants-complete-guide-salmiya", catKey: "dental", key: "implants" },
  { to: "/why-dental-care-is-crucial", catKey: "dental", key: "whyDental" },
  { to: "/signs-you-may-need-root-canal", catKey: "dental", key: "rootCanal" },
  { to: "/acne-scarring-treatment-options", catKey: "dermatology", key: "acneScars" },
  { to: "/understanding-pcos-symptoms-diagnosis-treatment", catKey: "gynecology", key: "pcos" },
  { to: "/understanding-high-cholesterol-what-your-numbers-mean", catKey: "internal", key: "cholesterol" },
] as { to: string; catKey: string; key: string }[];



function Page() {
  const { t, i18n } = useTranslation();
  const locale = (i18n.resolvedLanguage || i18n.language || "en").split("-")[0];
  const isRtl = locale === "ar";
  return (
    <div lang={locale} dir={isRtl ? "rtl" : "ltr"} className={isRtl ? "text-right" : undefined}>
      <PageHero
        eyebrow={t("blog.eyebrow")}
        title={t("blog.title")}
        intro={t("blog.intro")}
      />
      <section className="container-x pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 auto-rows-fr gap-5">
          {posts.map((p, i) => (
            <ScrollReveal key={p.to} delay={i * 0.18} className="h-full">
              <Link to={p.to as "/blog"} className="group flex flex-col rounded-2xl border-2 border-primary-foreground/20 bg-primary p-6 md:p-7 hover:border-primary-foreground/40 transition h-full">
                <p className="text-xs uppercase tracking-[0.16em] text-primary-foreground/80">{t(`blog.categories.${p.catKey}`)}</p>
                <h2 className="mt-3 font-display text-2xl text-primary-foreground leading-snug">{t(`blog.posts.${p.key}.title`)}</h2>
                <p className="mt-3 text-sm text-primary-foreground/80">{t(`blog.posts.${p.key}.excerpt`)}</p>
                <span className="mt-auto pt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary-foreground">
                  {t("blog.readArticle")} <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
                </span>
              </Link>
            </ScrollReveal>
          ))}

        </div>
      </section>
    </div>
  );
}
