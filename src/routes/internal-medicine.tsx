import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import img from "@/assets/internal.webp";
import imgSm from "@/assets/internal-sm.webp";

export const Route = createFileRoute("/internal-medicine")({
  head: () => ({
    meta: [
      { title: "Internal Medicine in Salmiya — Cedar Clinic" },
      { name: "description", content: "Adult internal medicine in Salmiya covering allergies, asthma, heart disease, diabetes, hypertension, and more." },
      { property: "og:title", content: "Internal Medicine — Cedar Clinic" },
      { property: "og:description", content: "Adult internal medicine in Salmiya." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

const itemKeys = [
  "allergies","anxiety","arthritis","asthma","bph","bronchitis","chf","cad","depression",
  "emphysema","ed","gerd","htn","chol","diarrhea","joint","pharyngitis","sinusitis",
  "skin","ulcers","uti",
] as const;

function Page() {
  const { t } = useTranslation();
  return (
    <>
      <PageHero
        eyebrow={t("internal.eyebrow")}
        title={t("internal.title")}
        intro={t("internal.intro")}
      >
        <Link to="/book" className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3 text-sm font-medium">
          {t("nav.booking")} <ArrowUpRight className="h-4 w-4" />
        </Link>
      </PageHero>

      <section className="container-x">
        <div className="aspect-[21/9] overflow-hidden rounded-3xl bg-muted">
          <img src={img} srcSet={`${imgSm} 450w, ${img} 900w`} sizes="100vw" alt="" width={900} height={675} loading="lazy" decoding="async" className="h-full w-full object-cover" />
        </div>
      </section>

      <section className="container-x py-20 md:py-28">
        <div className="grid lg:grid-cols-3 gap-10">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-primary/80">{t("internal.listEyebrow")}</p>
            <h2 className="mt-3 font-display text-3xl md:text-4xl">{t("internal.listTitle")}</h2>
            <p className="mt-4 text-muted-foreground">{t("internal.listIntro")}</p>
          </div>
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-0.5 bg-primary-foreground/20 rounded-2xl overflow-hidden border border-primary-foreground/20">
            {itemKeys.map((k) => (
              <div key={k} className="bg-primary p-6">
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-lg text-primary-foreground">{t(`internal.items.${k}.t`)}</h3>
                </div>
                <p className="mt-2 text-sm text-primary-foreground/80">{t(`internal.items.${k}.d`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
