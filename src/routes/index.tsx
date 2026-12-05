import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Sparkles, Stethoscope, Smile, Flower2, Scissors, Baby, Heart, Brain } from "lucide-react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { ScrollReveal } from "@/components/site/ScrollReveal";
import { AnimatedCounter, formatStatNumber } from "@/components/site/AnimatedCounter";

const PATIENT_START_DATE = "2026-09-06";
const PATIENT_STARTING_COUNT = 16280;
const PATIENT_DAILY_GROWTH = 0;

function useDynamicPatientCount() {
  const [count, setCount] = useState(PATIENT_STARTING_COUNT);

  useEffect(() => {
    const start = new Date(PATIENT_START_DATE).getTime();
    const daysPassed = Math.max(0, Math.floor((Date.now() - start) / (1000 * 60 * 60 * 24)));
    setCount(PATIENT_STARTING_COUNT + daysPassed * PATIENT_DAILY_GROWTH);
  }, []);

  return count;
}


import dentalImg from "@/assets/dentistry-pic.webp.asset.json";
import dentalImgSm from "@/assets/dentistry-pic-sm.webp.asset.json";
import dermaImg from "@/assets/dermatology-card.webp.asset.json";
import dermaImgSm from "@/assets/dermatology-card-sm.webp.asset.json";
import internalImg from "@/assets/internal.webp";
import internalImgSm from "@/assets/internal-sm.webp";
import gynoImg from "@/assets/gyno-new.webp.asset.json";
import gynoImgSm from "@/assets/gyno-new-sm.webp.asset.json";
import heroVideo from "@/assets/hero-video-720p.mp4.asset.json";
import heroPoster from "@/assets/hero-poster.webp.asset.json";
import heroAwarenessImg from "@/assets/hero-breast-cancer.webp.asset.json";
import heroClinicBg from "@/assets/hero-clinic-bg.webp.asset.json";

// Hero background switch: "image" = still photo, "video" = doctors video.
// Set back to "video" after October.
const HERO_MODE: "image" | "video" = "image";
// Still photo shown when HERO_MODE is "image": heroClinicBg (clinic) or heroAwarenessImg (pink ribbon, October).
const HERO_IMAGE = heroClinicBg;
import plasticSurgeryImg from "@/assets/plastic-surgery.webp.asset.json";
import plasticSurgeryImgSm from "@/assets/plastic-surgery-sm.webp.asset.json";
import psychiatryImg from "@/assets/psychiatry.webp.asset.json";
import psychiatryImgSm from "@/assets/psychiatry-sm.webp.asset.json";
import pediatricImg from "@/assets/pediatric.webp.asset.json";
import pediatricImgSm from "@/assets/pediatric-sm.webp.asset.json";
import cardiologyImg from "@/assets/cardiology.webp.asset.json";
import cardiologyImgSm from "@/assets/cardiology-sm.webp.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cedar Clinic — Modern Medical Care in Salmiya, Kuwait" },
      { name: "description", content: "Dental, dermatology, internal medicine, gynecology, and cardiology under one calm roof in Salmiya. Plastic surgery, pediatric, and psychiatry coming soon." },
      { property: "og:title", content: "Cedar Clinic — Modern Medical Care in Salmiya, Kuwait" },
      { property: "og:description", content: "Dental, dermatology, internal medicine, and gynecology under one calm roof in Salmiya. More specialties coming soon." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: HERO_MODE === "image"
      ? [{ rel: "preload", as: "image", href: HERO_IMAGE.url, type: "image/webp", fetchPriority: "high" }]
      : [],
  }),
  component: Home,
});

function Home() {
  const { t, i18n } = useTranslation();
  const patientCount = useDynamicPatientCount();

  const marqueeItems: {
    label: string;
    to?: "/dental" | "/dermatology" | "/internal-medicine" | "/gynecology" | "/cardiology";
    comingSoon?: boolean;
  }[] = [
    { label: t("home.marquee.dentistry"), to: "/dental" },
    { label: t("home.marquee.dermatology"), to: "/dermatology" },
    { label: t("home.marquee.internal"), to: "/internal-medicine" },
    { label: t("home.marquee.gynecology"), to: "/gynecology" },
    { label: t("nav.cardiology"), to: "/cardiology" },
    { label: t("nav.plasticSurgery"), comingSoon: true },
    { label: t("nav.pediatric"), comingSoon: true },
    { label: t("nav.psychiatry"), comingSoon: true },
  ];

  const services = [
    { to: "/dental" as const, title: t("nav.dental"), blurb: t("home.cards.dental"), img: dentalImg.url, imgSm: dentalImgSm.url, icon: Smile },
    { to: "/dermatology" as const, title: t("nav.dermatology"), blurb: t("home.cards.dermatology"), img: dermaImg.url, imgSm: dermaImgSm.url, icon: Sparkles },
    { to: "/internal-medicine" as const, title: t("nav.internalMedicine"), blurb: t("home.cards.internal"), img: internalImg, imgSm: internalImgSm, icon: Stethoscope },
    { to: "/gynecology" as const, title: t("nav.gynecology"), blurb: t("home.cards.gynecology"), img: gynoImg.url, imgSm: gynoImgSm.url, icon: Flower2 },
    { to: "/cardiology" as const, title: t("nav.cardiology"), blurb: t("home.cards.cardiology"), img: cardiologyImg.url, imgSm: cardiologyImgSm.url, icon: Heart },
  ];

  const comingSoon = [
    { title: t("nav.plasticSurgery"), blurb: t("home.cards.plasticSurgery"), icon: Scissors, img: plasticSurgeryImg.url, imgSm: plasticSurgeryImgSm.url },
    { title: t("nav.pediatric"), blurb: t("home.cards.pediatric"), icon: Baby, img: pediatricImg.url, imgSm: pediatricImgSm.url },
    { title: t("nav.psychiatry"), blurb: t("home.cards.psychiatry"), icon: Brain, img: psychiatryImg.url, imgSm: psychiatryImgSm.url },
  ];

  return (
    <>
      <section className="relative overflow-hidden min-h-[75vh] md:min-h-[80vh] flex items-center justify-center -mt-16 pt-16 md:-mt-20 md:pt-20">
        {HERO_MODE === "video" ? (
          <>
            <video
              src={heroVideo.url}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={heroPoster.url}
              className="absolute inset-0 h-full w-full object-cover"
              aria-label="Cedar Clinic doctors"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/50" />
          </>
        ) : (
          <>
            <img
              src={HERO_IMAGE.url}
              alt="Cedar Clinic doctor in a modern clinic with a city skyline at dusk"
              fetchPriority="high"
              loading="eager"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-[70%_center] md:object-[right_center]"
            />
            <div className="absolute inset-0 bg-[oklch(0.22_0.06_255/0.28)] md:bg-[oklch(0.22_0.06_255/0.18)]" />
            <div className="absolute inset-0 bg-gradient-to-b from-[oklch(0.22_0.06_255/0.78)] via-[oklch(0.22_0.06_255/0.55)] to-[oklch(0.22_0.06_255/0.82)] md:bg-gradient-to-r md:from-[oklch(0.22_0.06_255/0.72)] md:via-[oklch(0.22_0.06_255/0.45)] md:to-[oklch(0.22_0.06_255/0.3)]" />
          </>
        )}
        <div className="container-x relative z-10 py-20 md:py-28 flex justify-center">
          <motion.div
            className="max-w-3xl text-center"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <p className="text-xs uppercase tracking-[0.2em] text-white/80">{t("home.eyebrow")}</p>
            <h1 className="mt-4 font-display text-5xl md:text-7xl leading-[1.02] text-white">
              {t("home.titleLine1")}<br />{t("home.titleLine2")}
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/85 mx-auto">{t("home.intro")}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/book" className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3 text-sm font-medium hover:opacity-90 transition">
                {t("nav.booking")} <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link to="/doctors" className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 backdrop-blur-sm text-white px-6 py-3 text-sm font-medium hover:bg-white/20 transition">
                {t("home.meetDoctors")}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="border-y border-border/60 bg-secondary/40 overflow-hidden">
        <div className="marquee-track py-4">
          {[0, 1, 2, 3].map((set) =>
            marqueeItems.map((item, i) =>
              item.comingSoon ? (
                <span
                  key={`set-${set}-${i}`}
                  className="shrink-0 inline-flex items-center gap-3 px-6 font-display text-2xl text-muted-foreground"
                >
                  {item.label}
                  <span className="text-[10px] uppercase tracking-wide bg-muted text-muted-foreground px-2 py-0.5 rounded-full font-sans">
                    {t("comingSoon")}
                  </span>
                  <span className="text-primary/40">·</span>
                </span>
              ) : (
                <Link
                  key={`set-${set}-${i}`}
                  to={item.to!}
                  className="shrink-0 inline-flex items-center gap-6 px-6 font-display text-2xl text-foreground hover:text-primary transition"
                >
                  {item.label} <span className="text-primary/40">·</span>
                </Link>
              )
            )
          )}
        </div>
      </section>



      <section className="container-x py-16 md:py-20 border-b border-border/60">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { to: patientCount, suffix: "+", labelKey: "home.stats.patients", fallback: "Patients cared for" },
            { to: 20, suffix: "+", labelKey: "home.stats.years", fallback: "Years of experience" },
            { to: 4, suffix: ".8", labelKey: "home.stats.rating", fallback: "Google rating" },
            { to: 8, suffix: "", labelKey: "home.stats.specialties", fallback: "Specialties" },
          ].map((s, i) => (
            <ScrollReveal key={s.labelKey} delay={i * 0.18}>
              <div>
                <div className="font-display text-4xl md:text-5xl text-primary">
                  {s.suffix === ".8" ? (
                    <span>{formatStatNumber(4.8, i18n.resolvedLanguage ?? i18n.language)}</span>
                  ) : (
                    <AnimatedCounter to={s.to} suffix={s.suffix} />
                  )}
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{t(s.labelKey, { defaultValue: s.fallback })}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="container-x py-20 md:py-28">
        <ScrollReveal>
          <div className="flex items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-primary/80">{t("home.specialtiesEyebrow")}</p>
              <h2 className="mt-3 font-display text-3xl md:text-5xl max-w-2xl">{t("home.specialtiesTitle")}</h2>
            </div>
          </div>
        </ScrollReveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s, i) => (
            <ScrollReveal key={s.to} delay={i * 0.12}>
              <Link to={s.to} className="group relative overflow-hidden rounded-2xl bg-primary border-2 border-primary-foreground/20 flex flex-col h-full transition-shadow duration-500 hover:shadow-xl hover:shadow-foreground/5 hover:border-primary-foreground/40">
                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                  <img src={s.img} srcSet={`${s.imgSm} 450w, ${s.img} 900w`} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" alt="" width={900} height={675} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 ease-out will-change-transform group-hover:scale-105" />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-primary-foreground/70 via-primary-foreground/20 to-transparent opacity-0 translate-y-4 transition-all duration-500 ease-out group-hover:opacity-100 group-hover:translate-y-0" />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-2">
                    <s.icon className="h-4 w-4 text-primary-foreground transition-colors group-hover:text-white" />
                    <h3 className="font-display text-xl text-primary-foreground">{s.title}</h3>
                  </div>
                  <p className="mt-2 text-sm text-primary-foreground/80 flex-1">{s.blurb}</p>
                  <span className="mt-4 text-sm text-primary-foreground inline-flex items-center gap-1 transition-colors group-hover:text-white">
                    {t("home.learnMore")} <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </ScrollReveal>
          ))}
          {comingSoon.map((s, i) => (
            <ScrollReveal key={s.title} delay={(i + 5) * 0.12}>
              <div className="group relative overflow-hidden rounded-2xl bg-primary border-2 border-dashed border-primary-foreground/30 flex flex-col h-full">
                <div className="aspect-[4/3] overflow-hidden bg-muted">
                  <img
                    src={s.img}
                    srcSet={`${s.imgSm} 450w, ${s.img} 900w`}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    alt=""
                    width={900}
                    height={675}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out will-change-transform group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-2">
                    <s.icon className="h-4 w-4 text-primary-foreground/80" />
                    <h3 className="font-display text-xl text-primary-foreground">{s.title}</h3>
                  </div>
                  <p className="mt-2 text-sm text-primary-foreground/80 flex-1">{s.blurb}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-primary-foreground bg-primary-foreground/15 px-2.5 py-1 rounded-full self-start">
                    {t("comingSoon")}
                  </span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <ScrollReveal>
        <section className="container-x pb-24">
          <div className="rounded-3xl bg-primary text-primary-foreground p-10 md:p-16 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h2 className="font-display text-3xl md:text-4xl">{t("home.ctaTitle", { defaultValue: "Book your visit today" })}</h2>
              <p className="mt-3 text-primary-foreground/80 max-w-lg">{t("home.ctaBody", { defaultValue: "Salmiya, Kuwait. Saturday to Thursday, 9am to 9pm." })}</p>
            </div>
            <Link to="/book" className="inline-flex items-center gap-2 rounded-full bg-background text-foreground px-6 py-3 text-sm font-medium hover:opacity-90 transition self-start md:self-auto">
              {t("nav.booking")} <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </ScrollReveal>
    </>
  );

}
