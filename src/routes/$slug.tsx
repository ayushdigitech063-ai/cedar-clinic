import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Heart,
  Phone,
  Plus,
  Minus,
  ShieldCheck,
  Smile,
  Sparkles,
  Star,
  Stethoscope,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/$slug")({
  component: ServiceDetailPage,
});

type ServiceDetail = {
  id: string;
  category_id: string;
  name: string;
  slug: string | null;
  seo_title: string | null;
  content: string | null;
  price: number | null;
  currency: string;
};

type ServiceContentSections = {
  seoTitle?: string;
  heroImage?: string;
  aboutImage?: string;
  beforeImage?: string;
  afterImage?: string;
  intro: string;
  about: string;
  treatments: string[];
  whoIsFor: string[];
  reviews: { name: string; text: string }[];
  faqs: { q: string; a: string }[];
  seoContent: string;
};

function parseContent(raw: string | null, lang: string): ServiceContentSections {
  if (!raw) return { intro: "", about: "", treatments: [], whoIsFor: [], reviews: [], faqs: [], seoContent: "" };
  try {
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object") {
      const shortLang = (lang || "en").split("-")[0];
      const src =
        parsed.locales && typeof parsed.locales === "object"
          ? (parsed.locales[shortLang] && Object.values(parsed.locales[shortLang]).some((v) => String(v ?? "").trim() !== "")
              ? parsed.locales[shortLang]
              : parsed.locales.en ?? parsed)
          : parsed;
      if ("about" in src || "intro" in src || "seoContent" in src || "seoTitle" in src) {
        const treatments = String(src.treatments ?? "")
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean);
        const whoIsFor = String(src.whoIsFor ?? "")
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean);
        const reviews = String(src.reviews ?? "")
          .split("\n")
          .map((line) => {
            const [name, ...rest] = line.split("|");
            return { name: (name ?? "").trim(), text: rest.join("|").trim() };
          })
          .filter((r) => r.name && r.text);
        const faqs = String(src.faqs ?? "")
          .split("\n")
          .map((line) => {
            const [q, ...rest] = line.split("|");
            return { q: (q ?? "").trim(), a: rest.join("|").trim() };
          })
          .filter((f) => f.q && f.a);
        return {
          seoTitle: String(src.seoTitle ?? "").trim(),
          heroImage: String(src.heroImage ?? "").trim(),
          aboutImage: String(src.aboutImage ?? "").trim(),
          beforeImage: String(src.beforeImage ?? "").trim(),
          afterImage: String(src.afterImage ?? "").trim(),
          intro: String(src.intro ?? "").trim(),
          about: String(src.about ?? "").trim(),
          treatments,
          whoIsFor,
          reviews,
          faqs,
          seoContent: String(src.seoContent ?? "").trim(),
        };
      }
    }
  } catch {
    // Plain text fallback
  }
  return { intro: "", about: raw.trim(), treatments: [], whoIsFor: [], reviews: [], faqs: [], seoContent: "" };
}

function ServiceDetailPage() {
  const { slug } = Route.useParams();
  const { t, i18n } = useTranslation();
  const [service, setService] = useState<ServiceDetail | null>(null);
  const [relatedSubs, setRelatedSubs] = useState<{ id: string; name: string; slug: string; seo_title: string | null }[]>([]);
  const [loading, setLoading] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    supabase
      .from("services")
      .select("id,category_id,name,slug,seo_title,content,price,currency")
      .eq("slug", slug)
      .maybeSingle()
      .then(async ({ data }) => {
        if (!active) return;
        const svc = data as ServiceDetail | null;
        setService(svc);
        if (svc?.category_id) {
          const { data: others } = await supabase
            .from("services")
            .select("id,name,slug,seo_title")
            .eq("category_id", svc.category_id)
            .not("slug", "is", null)
            .neq("id", svc.id)
            .order("sort_order");
          if (active && others) {
            setRelatedSubs(
              others.filter((o): o is { id: string; name: string; slug: string; seo_title: string | null } => Boolean(o.slug)),
            );
          }
        } else {
          setRelatedSubs([]);
        }
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-muted-foreground">
        Loading...
      </div>
    );
  }

  if (!service) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
        <h1 className="text-4xl font-bold text-foreground">404</h1>
        <p className="mt-2 text-muted-foreground">Service page not found.</p>
        <Button asChild className="mt-6">
          <Link to="/dental">Back to Dental Services</Link>
        </Button>
      </div>
    );
  }

  const sections = parseContent(service.content, i18n.language);
  const heading = sections.seoTitle || service.seo_title || service.name;
  const aboutParagraphs = sections.about
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  const seoParagraphs = sections.seoContent
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div className="bg-white text-slate-900">
      {/* 1. Centered Hero Section with Background Image */}
      <section
        className="relative overflow-hidden bg-primary text-white py-20 md:py-28 px-4"
        style={
          sections.heroImage
            ? {
                backgroundImage: `linear-gradient(rgba(10, 37, 64, 0.72), rgba(10, 37, 64, 0.82)), url(${sections.heroImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }
            : undefined
        }
      >
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-sm px-3.5 py-1 text-xs font-medium text-white">
            <ShieldCheck className="h-3.5 w-3.5" />
            {t("servicePage.badge")}
          </div>
          <h1 className="mt-4 font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            {heading}
          </h1>
          <p className="mt-4 text-base md:text-lg text-white/90 max-w-2xl leading-relaxed">
            {sections.intro ||
              `Gentle care, advanced technology and personalized ${service.name.toLowerCase()} treatment for a healthier, brighter smile in Salmiya, Kuwait.`}
          </p>
          {service.price != null && (
            <p className="mt-3 text-sm font-semibold text-white/95">
              {t("servicePage.startingFrom")} {service.price} {service.currency}
            </p>
          )}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg" variant="secondary" className="gap-2 rounded-full">
              <Link to="/book">
                <Calendar className="h-4 w-4" />
                {t("servicePage.bookNow")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="gap-2 rounded-full border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white"
            >
              <Link to="/contact">
                <Phone className="h-4 w-4" />
                {t("servicePage.contactUs")}
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 2. Why Choose Us (Steps Strip) */}
      <section className="border-b bg-slate-50/80 py-10 px-4">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-3 gap-6">
          <div className="flex items-start gap-3.5 rounded-xl bg-white p-4 border shadow-sm">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Stethoscope className="h-5 w-5" />
            </div>
            <div>
              <p className="font-semibold text-sm text-primary">{t("servicePage.step1Title")}</p>
              <p className="text-xs text-slate-500 mt-0.5">{t("servicePage.step1Desc")}</p>
            </div>
          </div>
          <div className="flex items-start gap-3.5 rounded-xl bg-white p-4 border shadow-sm">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="font-semibold text-sm text-primary">{t("servicePage.step2Title")}</p>
              <p className="text-xs text-slate-500 mt-0.5">{t("servicePage.step2Desc")}</p>
            </div>
          </div>
          <div className="flex items-start gap-3.5 rounded-xl bg-white p-4 border shadow-sm">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Heart className="h-5 w-5" />
            </div>
            <div>
              <p className="font-semibold text-sm text-primary">{t("servicePage.step3Title")}</p>
              <p className="text-xs text-slate-500 mt-0.5">{t("servicePage.step3Desc")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Treatments / Services Grid */}
      {sections.treatments.length > 0 && (
        <section className="max-w-6xl mx-auto py-14 px-4">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary/70">{t("servicePage.ourServices")}</p>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-primary">
              {t("servicePage.comprehensiveSolutions", { name: service.name })}
            </h2>
            <p className="text-sm text-slate-500">
              {t("servicePage.solutionsSubtitle")}
            </p>
          </div>
          <div className="mt-10 grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {sections.treatments.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl border bg-white p-5 text-center shadow-sm hover:shadow-md transition-shadow space-y-2"
              >
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-sm text-primary">{item}</h3>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 3. About Cedar Clinic (Left Image + Right Content) */}
      <section className="max-w-6xl mx-auto py-12 px-4">
        <div className="rounded-2xl bg-slate-50 border p-6 md:p-10 grid lg:grid-cols-2 gap-8 items-center">
          {/* Left Side Image */}
          <div className="overflow-hidden rounded-xl bg-primary/5 border aspect-[4/3] flex items-center justify-center">
            {sections.aboutImage ? (
              <img
                src={sections.aboutImage}
                alt={heading}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="p-8 text-center space-y-2">
                <Stethoscope className="mx-auto h-12 w-12 text-primary/40" />
                <p className="text-sm font-medium text-primary/70">Cedar Clinic — Salmiya, Kuwait</p>
                <p className="text-xs text-slate-400">Add About Image URL in Admin to display photo here</p>
              </div>
            )}
          </div>

          {/* Right Side Content */}
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary/70">{t("servicePage.aboutLabel")}</p>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-primary">
              {t("servicePage.aboutHeading", { name: service.name })}
            </h2>
            {aboutParagraphs.length > 0 ? (
              <div className="space-y-3 text-sm md:text-base text-slate-600 leading-relaxed whitespace-pre-line">
                {aboutParagraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            ) : (
              <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                At Cedar Clinic, we are committed to providing high-quality care with a personal touch. Our experienced team ensures you get the best treatment in a comfortable and friendly environment.
              </p>
            )}
            <div className="pt-2">
              <Button asChild className="rounded-full gap-2">
                <Link to="/book">
                  {t("servicePage.bookConsultation")} <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 3-Step Treatment Process */}
      <section className="max-w-6xl mx-auto py-14 px-4">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary/70">{t("servicePage.processLabel")}</p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-primary">
            {t("servicePage.processHeading")}
          </h2>
          <p className="text-sm text-slate-500">{t("servicePage.processSubtitle")}</p>
        </div>
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {[
            { step: "01", icon: Calendar, title: t("servicePage.p1Title"), desc: t("servicePage.p1Desc") },
            { step: "02", icon: Stethoscope, title: t("servicePage.p2Title"), desc: t("servicePage.p2Desc") },
            { step: "03", icon: Smile, title: t("servicePage.p3Title"), desc: t("servicePage.p3Desc") },
          ].map((item) => (
            <div key={item.step} className="relative rounded-2xl border bg-white p-6 pt-8 text-center shadow-sm space-y-2">
              <div className="mx-auto -mt-12 mb-2 flex h-9 w-9 items-center justify-center rounded-full bg-primary text-xs font-bold text-white shadow">
                {item.step}
              </div>
              <item.icon className="mx-auto h-6 w-6 text-primary" />
              <h3 className="font-semibold text-base text-primary">{item.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Who Is This Treatment For? */}
      {sections.whoIsFor.length > 0 && (
        <section className="max-w-6xl mx-auto py-10 px-4">
          <div className="rounded-2xl border bg-white p-6 md:p-8 shadow-sm space-y-5">
            <h2 className="font-display text-2xl font-bold text-primary">
              {t("servicePage.whoIsFor", { name: service.name })}
            </h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {sections.whoIsFor.map((point, idx) => (
                <div key={idx} className="flex items-start gap-2.5 rounded-xl bg-slate-50 p-3.5">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-700">{point}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Before & After Results */}
      {(sections.beforeImage || sections.afterImage) && (
        <section className="max-w-6xl mx-auto py-10 px-4">
          <div className="text-center max-w-2xl mx-auto space-y-2 mb-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary/70">{t("servicePage.realResults")}</p>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-primary">
              {t("servicePage.beforeAfter", { name: service.name })}
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {sections.beforeImage && (
              <div className="rounded-2xl border bg-white overflow-hidden shadow-sm">
                <div className="bg-slate-100 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-slate-600">{t("servicePage.before")}</div>
                <img src={sections.beforeImage} alt={`Before ${service.name}`} className="w-full aspect-[4/3] object-cover" />
              </div>
            )}
            {sections.afterImage && (
              <div className="rounded-2xl border bg-white overflow-hidden shadow-sm">
                <div className="bg-primary px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white">{t("servicePage.after")}</div>
                <img src={sections.afterImage} alt={`After ${service.name}`} className="w-full aspect-[4/3] object-cover" />
              </div>
            )}
          </div>
        </section>
      )}

      {/* Patient Reviews + Google Rating */}
      {sections.reviews.length > 0 && (
        <section className="bg-slate-50/70 border-t py-12 px-4">
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-primary/70">{t("servicePage.reviewsLabel")}</p>
                <h2 className="font-display text-2xl md:text-3xl font-bold text-primary">
                  {t("servicePage.reviewsHeading")}
                </h2>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border bg-white px-4 py-2 shadow-sm w-fit">
                <div className="flex text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <span className="text-sm font-bold text-slate-900">4.9</span>
                <span className="text-xs text-slate-500">{t("servicePage.googleRating")}</span>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-5">
              {sections.reviews.map((rev, idx) => (
                <div key={idx} className="rounded-2xl border bg-white p-5 shadow-sm space-y-3">
                  <div className="flex text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">&ldquo;{rev.text}&rdquo;</p>
                  <p className="text-xs font-semibold text-primary">— {rev.name}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. FAQs Section */}
      {sections.faqs.length > 0 && (
        <section className="bg-slate-50/70 border-t py-14 px-4">
          <div className="max-w-4xl mx-auto space-y-6">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-primary text-center">
              {t("servicePage.faqHeading")}
            </h2>
            <div className="space-y-3">
              {sections.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx} className="rounded-xl border bg-white shadow-sm overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-slate-50 transition-colors"
                    >
                      <h2 className="text-sm md:text-base font-semibold text-primary">
                        {idx + 1}. {faq.q}
                      </h2>
                      {isOpen ? (
                        <Minus className="h-4 w-4 text-primary shrink-0" />
                      ) : (
                        <Plus className="h-4 w-4 text-primary shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4">
                        <p className="text-sm text-slate-600 leading-relaxed">{faq.a}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 6. Dark-Blue CTA Banner */}
      <section className="max-w-6xl mx-auto py-10 px-4">
        <div className="rounded-2xl bg-primary text-primary-foreground py-10 px-6 text-center space-y-3 shadow-md">
          <h2 className="font-display text-2xl md:text-3xl font-bold">
            {t("servicePage.ctaHeading", { name: service.name })}
          </h2>
          <p className="text-sm text-primary-foreground/85 max-w-xl mx-auto">
            {t("servicePage.ctaSubtitle")}
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" variant="secondary" className="rounded-full gap-2">
              <Link to="/book">
                <Calendar className="h-4 w-4" />
                {t("servicePage.bookNow")}
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white gap-2"
            >
              <Link to="/contact">
                <Phone className="h-4 w-4" />
                {t("servicePage.contactUs")}
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 7. Bottom SEO Content Section */}
      {seoParagraphs.length > 0 && (
        <section className="border-t bg-slate-50/50 py-14 px-4">
          <div className="max-w-5xl mx-auto space-y-4">
            <h2 className="font-display text-2xl font-bold text-primary">
              {heading}
            </h2>
            <div className="space-y-3 text-sm md:text-base text-slate-600 leading-relaxed whitespace-pre-line">
              {seoParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. Related Subcategories Section */}
      {relatedSubs.length > 0 && (
        <section className="border-t bg-white py-12 px-4">
          <div className="max-w-5xl mx-auto space-y-5">
            <h2 className="font-display text-xl md:text-2xl font-bold text-primary">
              {t("servicePage.otherServices")}
            </h2>
            <div className="flex flex-wrap gap-3">
              {relatedSubs.map((sub) => (
                <Link
                  key={sub.id}
                  to="/$slug"
                  params={{ slug: sub.slug }}
                  className="inline-flex items-center gap-2 rounded-full border bg-slate-50 px-4 py-2 text-sm font-medium text-primary hover:bg-primary hover:text-white transition-colors"
                >
                  <span>{sub.seo_title || sub.name}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
