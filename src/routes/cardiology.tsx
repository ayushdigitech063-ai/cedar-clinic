import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import imgAsset from "@/assets/cardiology.webp.asset.json";
import imgSmAsset from "@/assets/cardiology-sm.webp.asset.json";
import { CARDIOLOGY_SERVICES } from "@/lib/cardiology-services";
const img = imgAsset.url;
const imgSm = imgSmAsset.url;

export const Route = createFileRoute("/cardiology")({
  head: () => ({
    meta: [
      { title: "Cardiology in Salmiya — Cedar Clinic" },
      { name: "description", content: "Cardiology consultations, ECG, 2D/4D and stress echocardiography, and Holter monitoring in Salmiya, Kuwait." },
      { property: "og:title", content: "Cardiology — Cedar Clinic" },
      { property: "og:description", content: "Heart health checks and ongoing follow-up in Salmiya, Kuwait." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const { t } = useTranslation();
  return (
    <>
      <PageHero
        eyebrow={t("cardiology.eyebrow")}
        title={t("cardiology.title")}
        intro={t("cardiology.intro")}
      >
        <Link to="/book" className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3 text-sm font-medium">
          {t("nav.booking")} <ArrowUpRight className="h-4 w-4" />
        </Link>
      </PageHero>

      <section className="container-x">
        <div className="aspect-[21/9] overflow-hidden rounded-3xl bg-muted">
          <img src={img} srcSet={`${imgSm} 800w, ${img} 1600w`} sizes="100vw" alt="" width={1600} height={1067} loading="lazy" decoding="async" className="h-full w-full object-cover" />
        </div>
      </section>

      <section className="container-x py-20 md:py-28">
        <div className="grid lg:grid-cols-3 gap-10">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-primary/80">{t("cardiology.listEyebrow")}</p>
            <h2 className="mt-3 font-display text-3xl md:text-4xl">{t("cardiology.listTitle")}</h2>
            <p className="mt-4 text-muted-foreground">{t("cardiology.listIntro")}</p>
          </div>
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-0.5 bg-primary-foreground/20 rounded-2xl overflow-hidden border border-primary-foreground/20">
            {CARDIOLOGY_SERVICES.map(({ key: k }) => (
              <div key={k} className="bg-primary p-6">
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-lg text-primary-foreground">{t(`cardiology.items.${k}.t`)}</h3>
                </div>
                <p className="mt-2 text-sm text-primary-foreground/80">{t(`cardiology.items.${k}.d`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
