import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { PageHero } from "@/components/site/PageHero";
import { ScrollReveal } from "@/components/site/ScrollReveal";
import walidAsset from "@/assets/dr-walid-v2.webp.asset.json";
import tarekAsset from "@/assets/dr-tarek-v2.webp.asset.json";
import monaAsset from "@/assets/dr-mona-v2.webp.asset.json";
import anasAsset from "@/assets/dr-anas-v2.webp.asset.json";
import bouhadibaAsset from "@/assets/dr-bouhadiba-v2.webp.asset.json";
import daliaAsset from "@/assets/dr-dalia.webp.asset.json";


export const Route = createFileRoute("/doctors")({
  head: () => ({
    meta: [
      { title: "Our Doctors — Cedar Clinic, Salmiya" },
      { name: "description", content: "Meet the senior specialists at Cedar Clinic Kuwait." },
      { property: "og:title", content: "Our Doctors — Cedar Clinic" },
      { property: "og:description", content: "Senior specialists across eight practices." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

const doctors = [
  { name: "Dr. Walid Abdulbaki", specialtyKey: "dentistry", bioKey: "walid", imageUrl: walidAsset.url },
  { name: "Dr. Tarek Al Rasheedi", specialtyKey: "internal", bioKey: "tarek", imageUrl: tarekAsset.url },
  { name: "Dr. Mona Alkandari", specialtyKey: "dentistry", bioKey: "monaAlkandari", imageUrl: monaAsset.url },
  { name: "Dr. Anas Mustafa Abdo", specialtyKey: "dentistry", bioKey: "anas", imageUrl: anasAsset.url },
  { name: "Dr. Mohamed Bouhadiba", specialtyKey: "gynecology", bioKey: "bouhadiba", imageUrl: bouhadibaAsset.url },
  { name: "Dr. Dalia Atef Kamel", specialtyKey: "cardiology", bioKey: "dalia", imageUrl: daliaAsset.url },
] as const;

function Page() {
  const { t, i18n } = useTranslation();
  const language = (i18n.resolvedLanguage ?? i18n.language).split("-")[0];
  return (
    <>
      <PageHero
        eyebrow={t("doctors.eyebrow")}
        title={t("doctors.title")}
        intro={t("doctors.intro")}
      />

      <section className="container-x pb-24">
        <h2 className="sr-only">{t("doctors.specialistsHeading")}</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {doctors.map((d, i) => (
            <ScrollReveal key={d.name} delay={i * 0.18}>
              <article
                dir={d.bioKey === "dalia" ? (language === "ar" ? "rtl" : "ltr") : undefined}
                lang={d.bioKey === "dalia" ? language : undefined}
                className="rounded-2xl border-2 border-primary-foreground/20 bg-primary p-7 flex flex-col h-full"
              >
                {d.imageUrl && (
                  <div className="-mx-7 -mt-7 mb-5 overflow-hidden rounded-t-2xl aspect-[4/5] bg-muted">
                    <img
                      src={d.imageUrl}
                      alt={t(`doctors.names.${d.bioKey}`)}
                      width={800}
                      height={1000}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                )}
                <p className="text-xs uppercase tracking-[0.16em] text-primary-foreground/80">
                  {t(`doctors.specialties.${d.specialtyKey}`)}
                </p>
                <h3 className="mt-2 font-display text-2xl text-primary-foreground">{t(`doctors.names.${d.bioKey}`)}</h3>
                <p className="mt-4 text-sm text-primary-foreground/80 leading-relaxed">
                  {t(`doctors.bios.${d.bioKey}`)}
                </p>
              </article>
            </ScrollReveal>
          ))}

        </div>
      </section>
    </>
  );
}
