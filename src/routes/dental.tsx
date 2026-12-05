import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero } from "@/components/site/PageHero";
import {
  Activity,
  ArrowUpRight,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  Clock,
  Gem,
  HeartPulse,
  Layers,
  Scan,
  ShieldCheck,
  Smile,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import imgAsset from "@/assets/dentistry-pic.webp.asset.json";
import beforeAsset from "@/assets/before.webp.asset.json";
import afterAsset from "@/assets/after.webp.asset.json";
import { BeforeAfter } from "@/components/site/BeforeAfter";

export const Route = createFileRoute("/dental")({
  head: () => ({
    meta: [
      { title: "Dental Clinic in Salmiya — Cedar Clinic" },
      { name: "description", content: "Braces, implants, veneers, oral surgery, root canals, and general dentistry in Salmiya." },
      { property: "og:title", content: "Dental — Cedar Clinic" },
      { property: "og:description", content: "Braces, implants, veneers, and more in Salmiya." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

const treatments = [
  { key: "braces", Icon: Smile },
  { key: "general", Icon: ShieldCheck },
  { key: "implants", Icon: Layers },
  { key: "surgery", Icon: Activity },
  { key: "root", Icon: HeartPulse },
  { key: "alignment", Icon: Sparkles },
  { key: "veneers", Icon: Gem },
] as const;

const highlights = [
  {
    Icon: Scan,
    title: "Digital 3D Diagnostics",
    desc: "Low-radiation digital X-rays and 3D intraoral scanning for accurate, comfortable treatment planning.",
  },
  {
    Icon: ShieldCheck,
    title: "Hospital-Grade Sterilization",
    desc: "Strict international autoclave and infection-control protocols between every single patient visit.",
  },
  {
    Icon: HeartPulse,
    title: "Gentle, Pain-Free Care",
    desc: "Modern local anesthesia and calm chairside care designed for anxious patients and families.",
  },
  {
    Icon: Clock,
    title: "Same-Day Emergency Slots",
    desc: "Dedicated daily openings in Salmiya for sudden toothaches, chipped teeth, or urgent dental care.",
  },
] as const;

const journeySteps = [
  {
    step: "01",
    Icon: CalendarCheck,
    title: "Book Your Slot Online",
    desc: "Pick your preferred dental specialist, date, and time in under a minute with instant confirmation.",
  },
  {
    step: "02",
    Icon: Stethoscope,
    title: "Consultation & Digital Scan",
    desc: "We examine your teeth, take any needed digital X-rays, and explain your options with transparent pricing.",
  },
  {
    step: "03",
    Icon: Sparkles,
    title: "Personalized Treatment",
    desc: "Receive calm, precise care—from routine cleaning to implants or veneers—with clear aftercare guidance.",
  },
] as const;

const faqs = [
  {
    q: "Are root canal treatments painful?",
    a: "No. With modern local anesthesia and rotary endodontics, a root canal feels similar to getting a routine filling. Most patients feel immediate relief from toothache.",
  },
  {
    q: "How long do braces or clear aligners take?",
    a: "Mild alignment cases can finish in 6–9 months, while comprehensive orthodontic cases typically take 12–18 months. Your orthodontist will give you an exact timeline after your scan.",
  },
  {
    q: "What is the difference between teeth whitening and veneers?",
    a: "Professional whitening brightens your natural enamel in one visit, whereas porcelain veneers are ultra-thin custom shells that reshape, close gaps, and permanently brighten your smile.",
  },
  {
    q: "Do you accept walk-ins or same-day dental emergencies?",
    a: "Yes. We reserve daily slots for urgent pain, swelling, or broken teeth. You can book online or message us on WhatsApp for the fastest available time.",
  },
] as const;

function Page() {
  const { t } = useTranslation();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  return (
    <>
      <PageHero
        eyebrow={t("dental.eyebrow")}
        title={t("dental.title")}
        intro={t("dental.intro")}
      >
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/book"
            className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3 text-sm font-medium shadow-sm transition-all hover:bg-primary/90 hover:shadow"
          >
            {t("nav.booking")} <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            to="/doctors"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-background/80 backdrop-blur-sm px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            {t("nav.doctors")}
          </Link>
        </div>
      </PageHero>

      <section className="container-x pb-16 md:pb-24">
        <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-muted/30 shadow-sm">
          <img
            src={imgAsset.url}
            alt={t("dental.title")}
            className="h-[260px] sm:h-[360px] md:h-[440px] w-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
        </div>
      </section>

      <section className="container-x pb-16 md:pb-24">
        <div className="mx-auto max-w-4xl text-center mb-10">
          <p className="text-xs uppercase tracking-[0.18em] text-primary/80 font-medium">
            {t("dental.realResultsEyebrow")}
          </p>
          <h2 className="mt-3 font-display text-3xl md:text-4xl">
            {t("dental.realResultsTitle")}
          </h2>
          <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
            {t("dental.realResultsCaption")}
          </p>
        </div>
        <div className="mx-auto max-w-4xl rounded-3xl border border-border/60 bg-card p-3 sm:p-4 shadow-sm">
          <BeforeAfter beforeSrc={afterAsset.url} afterSrc={beforeAsset.url} />
        </div>
      </section>

      <section className="container-x py-16 md:py-24 border-t border-border/50">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <p className="text-xs uppercase tracking-[0.18em] text-primary/80 font-medium">
              {t("dental.listEyebrow")}
            </p>
            <h2 className="mt-3 font-display text-3xl md:text-4xl">
              {t("dental.listTitle")}
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              {t("dental.listIntro")}
            </p>
            <div className="mt-6 flex items-center gap-2 text-sm text-primary font-medium">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>Salmiya, Kuwait</span>
            </div>
          </div>

          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-4">
            {treatments.map(({ key, Icon }) => (
              <div
                key={key}
                className="group relative flex flex-col justify-between rounded-2xl border border-border/70 bg-card p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
              >
                <div>
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl text-foreground">
                    {t(`dental.items.${key}.t`)}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {t(`dental.items.${key}.d`)}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-border/50 flex items-center justify-between">
                  <Link
                    to="/book"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
                  >
                    {t("nav.booking")}
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-16 md:py-24 border-t border-border/50">
        <div className="mx-auto max-w-2xl text-center mb-12">
          <p className="text-xs uppercase tracking-[0.18em] text-primary/80 font-medium">
            Why Cedar Dental
          </p>
          <h2 className="mt-3 font-display text-3xl md:text-4xl">
            Modern dentistry designed around your comfort
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {highlights.map(({ Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-2xl border border-border/70 bg-card p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
            >
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="font-display text-lg text-foreground">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-muted/35 border-y border-border/50 py-16 md:py-24">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <p className="text-xs uppercase tracking-[0.18em] text-primary/80 font-medium">
              Your Visit
            </p>
            <h2 className="mt-3 font-display text-3xl md:text-4xl">
              Three calm steps to a healthier smile
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {journeySteps.map(({ step, Icon, title, desc }) => (
              <div
                key={step}
                className="relative rounded-2xl border border-border/70 bg-background p-7 shadow-xs"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-display text-3xl font-semibold text-primary/20">
                    {step}
                  </span>
                </div>
                <h3 className="font-display text-xl text-foreground">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-16 md:py-24">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs uppercase tracking-[0.18em] text-primary/80 font-medium">
              Common Questions
            </p>
            <h2 className="mt-3 font-display text-3xl md:text-4xl">
              Dental FAQs
            </h2>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              Quick answers about comfort, timelines, and booking your dental visit in Salmiya.
            </p>
          </div>
          <div className="lg:col-span-7 space-y-3">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl border border-border/70 bg-card overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left font-display text-lg text-foreground hover:bg-muted/40 transition-colors"
                    aria-expanded={isOpen}
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-primary" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-muted-foreground leading-relaxed border-t border-border/40 pt-4">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container-x pb-20 md:pb-28">
        <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-12 sm:px-12 sm:py-16 text-primary-foreground shadow-lg">
          <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="max-w-xl">
              <p className="text-xs uppercase tracking-[0.18em] text-primary-foreground/75">
                {t("dental.eyebrow")}
              </p>
              <h2 className="mt-2 font-display text-3xl md:text-4xl">
                {t("dental.title")}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-primary-foreground/85">
                {t("dental.intro")}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/book"
                className="inline-flex items-center gap-2 rounded-full bg-background text-foreground px-6 py-3 text-sm font-medium shadow-sm transition-all hover:bg-background/90"
              >
                {t("nav.booking")} <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-foreground/10"
              >
                {t("nav.contact")}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
