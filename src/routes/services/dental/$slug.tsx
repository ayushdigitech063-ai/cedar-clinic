import { createFileRoute, Link, useParams } from "@tanstack/react-router";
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

function parseMetaHtml(html: string): Array<Record<string, string>> {
  if (!html.trim()) return [];
  const tags: Array<Record<string, string>> = [];
  const metaRegex = /<meta\s+([^>]+?)\s*\/?>/gi;
  let match: RegExpExecArray | null;
  while ((match = metaRegex.exec(html)) !== null) {
    const attrs: Record<string, string> = {};
    const attrRegex = /([a-zA-Z0-9:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
    let attrMatch: RegExpExecArray | null;
    while ((attrMatch = attrRegex.exec(match[1])) !== null) {
      attrs[attrMatch[1]] = attrMatch[2] ?? attrMatch[3] ?? "";
    }
    if (Object.keys(attrs).length > 0) tags.push(attrs);
  }
  return tags;
}

export const serviceLoader = async ({ params }: { params: { slug: string } }) => {
  const { data } = await supabase
    .from("services")
    .select("name,seo_title,content")
    .eq("slug", params.slug)
    .maybeSingle();
  return data ?? null;
};

export const serviceHead = ({ loaderData }: { loaderData: Awaited<ReturnType<typeof serviceLoader>> | undefined }) => {
  if (!loaderData) return {};
  let seo: { metaTitle?: string; metaDescription?: string; ogHtml?: string; xCardHtml?: string; schemaJson?: string } = {};
  try {
    const parsed = loaderData.content ? JSON.parse(loaderData.content) : null;
    if (parsed?.seo && typeof parsed.seo === "object") seo = parsed.seo;
  } catch { /* ignore */ }

  const title = seo.metaTitle?.trim() || loaderData.seo_title?.trim() || `${loaderData.name} | Cedar Clinic`;
  const description = seo.metaDescription?.trim();
  const meta: Array<Record<string, string>> = [
    { title },
    { property: "og:title", content: title },
    { name: "twitter:title", content: title },
  ];
  if (description) {
    meta.push(
      { name: "description", content: description },
      { property: "og:description", content: description },
      { name: "twitter:description", content: description },
    );
  }
  if (seo.ogHtml) meta.push(...parseMetaHtml(seo.ogHtml));
  if (seo.xCardHtml) meta.push(...parseMetaHtml(seo.xCardHtml));

  const scripts: Array<{ type: string; children: string }> = [];
  if (seo.schemaJson?.trim()) {
    try {
      JSON.parse(seo.schemaJson);
      scripts.push({ type: "application/ld+json", children: seo.schemaJson.trim() });
    } catch { /* ignore invalid JSON */ }
  }

  return { meta, scripts };
};

export const Route = createFileRoute("/services/dental/$slug")({
  loader: serviceLoader,
  head: serviceHead,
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
  menuName?: string;
  seoTitle?: string;
  heroImage?: string;
  aboutImage?: string;
  beforeImage?: string;
  afterImage?: string;
  intro: string;
  about: string;
  treatments: string[];
  processSteps: { title: string; description: string }[];
  whiteningInfo: string;
  comparisonTable: { feature: string; col1: string; col2: string }[];
  hollywoodSmile: string[];
  smileMakeover: string[];
  costFactors: string[];
  whoIsFor: string[];
  whyChoose: string[];
  maintenanceTips: string[];
  faqs: { q: string; a: string }[];
  seoContent: string;
};

function parseLines(raw: unknown): string[] {
  return String(raw ?? "")
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
}

function parsePairs(raw: unknown): { title: string; description: string }[] {
  return parseLines(raw).map((line) => {
    const [title, ...rest] = line.split("|");
    return { title: (title ?? "").trim(), description: rest.join("|").trim() };
  });
}

function parseContent(raw: string | null, lang: string): ServiceContentSections {
  const empty: ServiceContentSections = {
    intro: "",
    about: "",
    treatments: [],
    processSteps: [],
    whiteningInfo: "",
    comparisonTable: [],
    hollywoodSmile: [],
    smileMakeover: [],
    costFactors: [],
    whoIsFor: [],
    whyChoose: [],
    maintenanceTips: [],
    faqs: [],
    seoContent: "",
  };
  if (!raw) return empty;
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
        const comparisonTable = parseLines(src.comparisonTable)
          .map((line) => {
            const [feature, col1, col2] = line.split("|").map((s) => (s ?? "").trim());
            return { feature: feature ?? "", col1: col1 ?? "", col2: col2 ?? "" };
          })
          .filter((r) => r.feature);
        const faqs = parsePairs(src.faqs)
          .map((p) => ({ q: p.title, a: p.description }))
          .filter((f) => f.q && f.a);
        return {
          menuName: String(src.menuName ?? "").trim(),
          seoTitle: String(src.seoTitle ?? "").trim(),
          heroImage: String(src.heroImage ?? "").trim(),
          aboutImage: String(src.aboutImage ?? "").trim(),
          beforeImage: String(src.beforeImage ?? "").trim(),
          afterImage: String(src.afterImage ?? "").trim(),
          intro: String(src.intro ?? "").trim(),
          about: String(src.about ?? "").trim(),
          treatments: parseLines(src.treatments),
          processSteps: parsePairs(src.processSteps).filter((s) => s.title),
          whiteningInfo: String(src.whiteningInfo ?? "").trim(),
          comparisonTable,
          hollywoodSmile: parseLines(src.hollywoodSmile),
          smileMakeover: parseLines(src.smileMakeover),
          costFactors: parseLines(src.costFactors),
          whoIsFor: parseLines(src.whoIsFor),
          whyChoose: parseLines(src.whyChoose),
          maintenanceTips: parseLines(src.maintenanceTips),
          faqs,
          seoContent: String(src.seoContent ?? "").trim(),
        };
      }
    }
  } catch {
    // Plain text fallback
  }
  return { ...empty, about: raw.trim() };
}

function renderRichParagraph(text: string, idx: number) {
  const trimmed = text.trim();
  if (trimmed.startsWith("## ")) {
    return (
      <h2 key={idx} className="font-display text-xl md:text-2xl font-bold text-primary pt-3">
        {trimmed.slice(3)}
      </h2>
    );
  }
  const isStandaloneHeading =
    trimmed.length > 0 &&
    trimmed.length <= 85 &&
    !trimmed.includes("\n") &&
    !/[.,!;]$/.test(trimmed);
  if (isStandaloneHeading) {
    return (
      <h2 key={idx} className="font-display text-xl md:text-2xl font-bold text-primary pt-3">
        {trimmed.replace(/\*\*/g, "")}
      </h2>
    );
  }
  const parts = trimmed.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return (
    <p key={idx}>
      {parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return <strong key={i} className="font-bold text-slate-900">{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith("*") && part.endsWith("*")) {
          return <em key={i}>{part.slice(1, -1)}</em>;
        }
        return part;
      })}
    </p>
  );
}

export function ServiceDetailPage() {
  const { slug = "" } = useParams({ strict: false }) as { slug?: string };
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
  const displayName = sections.menuName || service.name;
  const heading = sections.seoTitle || service.seo_title || displayName;
  const aboutParagraphs = sections.about
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  const fullPageHtml: string = (() => {
    try {
      const parsed = service?.content ? JSON.parse(service.content) : null;
      const raw = typeof parsed?.fullPageContent === "string" ? parsed.fullPageContent.trim() : "";
      return raw && /<[a-z][\s\S]*>/i.test(raw) ? raw : "";
    } catch {
      return "";
    }
  })();

  const customSections: Array<{ heading: string; level?: "h2" | "h3"; body: string }> = (() => {
    try {
      const parsed = service?.content ? JSON.parse(service.content) : null;
      if (typeof parsed?.fullPageContent === "string" && parsed.fullPageContent.trim()) {
        const blocks: Array<{ heading: string; level?: "h2" | "h3"; body: string }> = [];
        let current: { heading: string; level?: "h2" | "h3"; bodyLines: string[] } = { heading: "", bodyLines: [] };
        for (const rawLine of parsed.fullPageContent.split("\n")) {
          const line = rawLine.trim();
          if (line.startsWith("### ")) {
            if (current.heading || current.bodyLines.length) blocks.push({ heading: current.heading, level: current.level, body: current.bodyLines.join("\n") });
            current = { heading: line.slice(4).trim(), level: "h3", bodyLines: [] };
          } else if (line.startsWith("## ")) {
            if (current.heading || current.bodyLines.length) blocks.push({ heading: current.heading, level: current.level, body: current.bodyLines.join("\n") });
            current = { heading: line.slice(3).trim(), level: "h2", bodyLines: [] };
          } else if (line) {
            current.bodyLines.push(line);
          }
        }
        if (current.heading || current.bodyLines.length) blocks.push({ heading: current.heading, level: current.level, body: current.bodyLines.join("\n") });
        return blocks;
      }
      return Array.isArray(parsed?.customSections) ? parsed.customSections : [];
    } catch {
      return [];
    }
  })();

  const seoParagraphs = sections.seoContent
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div className="bg-white text-slate-900 overflow-x-hidden">
      {fullPageHtml ? (
        <>
          <div
            className="w-full"
            dangerouslySetInnerHTML={{ __html: fullPageHtml }}
          />
          {(sections.beforeImage || sections.afterImage) && (
            <section className="pb-12 px-4 md:px-8 bg-white">
              <div className="w-full max-w-6xl mx-auto grid sm:grid-cols-2 gap-6">
                {sections.beforeImage && (
                  <div className="overflow-hidden rounded-xl border bg-slate-50">
                    <div className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-slate-500 border-b">Before</div>
                    <img src={sections.beforeImage} alt={`${service?.name ?? "Treatment"} Before`} className="w-full h-72 object-cover" />
                  </div>
                )}
                {sections.afterImage && (
                  <div className="overflow-hidden rounded-xl border bg-slate-50">
                    <div className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary border-b">After</div>
                    <img src={sections.afterImage} alt={`${service?.name ?? "Treatment"} After`} className="w-full h-72 object-cover" />
                  </div>
                )}
              </div>
            </section>
          )}
          {(sections as any).whyImage && (
            <section className="pb-12 px-4 md:px-8 bg-white">
              <div className="w-full max-w-6xl mx-auto overflow-hidden rounded-xl border bg-slate-50">
                <img src={(sections as any).whyImage} alt={`Why Choose Cedar Clinic for ${service?.name ?? "Treatment"}`} className="w-full max-h-96 object-cover" />
              </div>
            </section>
          )}
        </>
      ) : (
        <>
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
              <a href="tel:+96599481111">
                <Phone className="h-4 w-4" />
                +965 9948 1111
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* 2. About Cedar Clinic (Left Image + Right Content) */}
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
            <h2 className="font-display text-2xl md:text-3xl font-bold text-primary">
              {t("servicePage.aboutHeading", { name: displayName })}
            </h2>
            {aboutParagraphs.length > 0 ? (
              <div className="space-y-3 text-sm md:text-base text-slate-600 leading-relaxed text-left">
                {aboutParagraphs.map((p, idx) => renderRichParagraph(p, idx))}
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

      {/* 3. Our Services (Treatments Grid) */}
      {sections.treatments.length > 0 && (
        <section className="max-w-6xl mx-auto py-12 px-4">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary/70">{t("servicePage.ourServices")}</p>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-primary">
              {t("servicePage.comprehensiveSolutions", { name: displayName })}
            </h2>
            <p className="text-sm text-slate-500">
              {t("servicePage.solutionsSubtitle")}
            </p>
          </div>
          <div className="mt-10 grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {sections.treatments.slice(0, 9).map((item, idx) => (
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

      {/* 4. Steps (3-Step Treatment Process) */}
      <section className="max-w-6xl mx-auto py-12 px-4">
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

      {/* 5. Content (SEO Content Section) */}
      {customSections.length > 0 && (
        <section className="py-12 px-4 bg-white">
          <div className="max-w-4xl mx-auto space-y-10">
            {customSections.map((sec, idx) => {
              const lines = sec.body.split("\n").map((l) => l.trim()).filter(Boolean);
              const tableRows = lines.filter((l) => l.startsWith("|") && l.endsWith("|"));
              const nonTableLines = lines.filter((l) => !(l.startsWith("|") && l.endsWith("|")));

              return (
                <div key={idx} className="space-y-3">
                  {sec.heading && (sec.level === "h3" ? (
                    <h3 className="text-xl font-semibold text-slate-900">{sec.heading}</h3>
                  ) : (
                    <h2 className="text-2xl md:text-3xl font-semibold text-slate-900">{sec.heading}</h2>
                  ))}
                  {nonTableLines.map((line, i) =>
                    line.startsWith("- ") ? (
                      <div key={i} className="flex items-start gap-2.5 text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-1" />
                        <span>{line.slice(2)}</span>
                      </div>
                    ) : (
                      <p key={i} className="text-slate-700 leading-relaxed">{line}</p>
                    ),
                  )}
                  {tableRows.length > 0 && (
                    <div className="overflow-x-auto rounded-lg border border-slate-200">
                      <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 text-slate-900 font-semibold">
                          <tr>
                            {tableRows[0].slice(1, -1).split("|").map((cell, cIdx) => (
                              <th key={cIdx} className="px-4 py-3 border-b border-slate-200">{cell.trim()}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                          {tableRows.slice(1).map((row, rIdx) => (
                            <tr key={rIdx} className="bg-white">
                              {row.slice(1, -1).split("|").map((cell, cIdx) => (
                                <td key={cIdx} className="px-4 py-3 text-slate-700">{cell.trim()}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {seoParagraphs.length > 0 && (
        <section className="border-t border-b bg-slate-50/50 py-14 px-4">
          <div className="max-w-5xl mx-auto space-y-4">
            <h2 className="font-display text-2xl font-bold text-primary">
              {heading}
            </h2>
            <div className="space-y-3 text-sm md:text-base text-slate-600 leading-relaxed text-left">
              {seoParagraphs.map((p, idx) => renderRichParagraph(p, idx))}
            </div>
          </div>
        </section>
      )}

      {/* Who Is This Treatment For? */}
      {sections.whoIsFor.length > 0 && (
        <section className="max-w-6xl mx-auto py-10 px-4">
          <div className="rounded-2xl border bg-white p-6 md:p-8 shadow-sm space-y-5">
            <h2 className="font-display text-2xl font-bold text-primary">
              {t("servicePage.whoIsFor", { name: displayName })}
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
              {t("servicePage.beforeAfter", { name: displayName })}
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

      {/* Treatment Process Steps */}
      {sections.processSteps.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 py-12 space-y-6">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-primary">
            Our Treatment Process
          </h2>
          <div className="grid md:grid-cols-3 gap-5">
            {sections.processSteps.map((step, idx) => (
              <div key={idx} className="rounded-2xl border bg-white p-6 shadow-sm space-y-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                  {idx + 1}
                </span>
                <h3 className="font-semibold text-lg text-slate-900">{step.title}</h3>
                {step.description && <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Teeth Whitening / Procedure Details */}
      {sections.whiteningInfo && (
        <section className="bg-slate-50/70 border-t py-12 px-4">
          <div className="max-w-4xl mx-auto space-y-4 text-slate-700 leading-relaxed">
            {sections.whiteningInfo.split(/\n\s*\n/).map((block, idx) => {
              const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
              if (lines.length >= 2 && lines.every((l) => l.includes("|"))) {
                const rows = lines.map((l) => l.split("|").map((c) => c.trim()));
                return (
                  <div key={idx} className="overflow-x-auto rounded-2xl border bg-white shadow-sm my-4">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="bg-slate-50 border-b text-slate-900 font-semibold">
                          {rows[0].map((cell, ci) => (
                            <th key={ci} className="p-3.5">{cell}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {rows.slice(1).map((row, ri) => (
                          <tr key={ri} className="hover:bg-slate-50/50">
                            {row.map((cell, ci) => (
                              <td key={ci} className={`p-3.5 ${ci === 0 ? "font-medium text-slate-900" : "text-slate-600"}`}>{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              }
              if (lines.length >= 1 && lines.every((l) => /^[-•]\s+/.test(l))) {
                return (
                  <ul key={idx} className="space-y-2 pl-1">
                    {lines.map((l, li) => (
                      <li key={li} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-1" />
                        <span>{l.replace(/^[-•]\s+/, "")}</span>
                      </li>
                    ))}
                  </ul>
                );
              }
              return renderRichParagraph(block, idx);
            })}
          </div>
        </section>
      )}

      {/* Comparison Table */}
      {sections.comparisonTable.length > 0 && (
        <section className="max-w-5xl mx-auto px-4 py-12 space-y-6">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-primary text-center">
            Emax and Nano Veneers Comparison
          </h2>
          <div className="overflow-x-auto rounded-2xl border bg-white shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b text-slate-900 font-semibold">
                  <th className="p-4">{sections.comparisonTable[0].feature}</th>
                  <th className="p-4">{sections.comparisonTable[0].col1}</th>
                  <th className="p-4">{sections.comparisonTable[0].col2}</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {sections.comparisonTable.slice(1).map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50">
                    <td className="p-4 font-medium text-slate-900">{row.feature}</td>
                    <td className="p-4 text-slate-600">{row.col1}</td>
                    <td className="p-4 text-slate-600">{row.col2}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Hollywood Smile, Smile Makeover & Cost Factors */}
      {(sections.hollywoodSmile.length > 0 || sections.smileMakeover.length > 0 || sections.costFactors.length > 0) && (
        <section className="bg-slate-50/70 border-t py-12 px-4">
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
            {sections.hollywoodSmile.length > 0 && (
              <div className="rounded-2xl border bg-white p-6 shadow-sm space-y-3">
                <h3 className="font-display text-xl font-bold text-primary">Planning a Hollywood Smile</h3>
                <ul className="space-y-2 text-sm text-slate-600">
                  {sections.hollywoodSmile.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {sections.smileMakeover.length > 0 && (
              <div className="rounded-2xl border bg-white p-6 shadow-sm space-y-3">
                <h3 className="font-display text-xl font-bold text-primary">Smile Makeover Steps</h3>
                <ul className="space-y-2 text-sm text-slate-600">
                  {sections.smileMakeover.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {sections.costFactors.length > 0 && (
              <div className="rounded-2xl border bg-white p-6 shadow-sm space-y-3">
                <h3 className="font-display text-xl font-bold text-primary">What Affects the Cost?</h3>
                <ul className="space-y-2 text-sm text-slate-600">
                  {sections.costFactors.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Why Choose Cedar Clinic & Maintenance Tips */}
      {(sections.whyChoose.length > 0 || sections.maintenanceTips.length > 0) && (
        <section className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-6">
          {sections.whyChoose.length > 0 && (
            <div className="rounded-2xl border bg-white p-6 shadow-sm space-y-3">
              <h2 className="font-display text-xl md:text-2xl font-bold text-primary">Why Choose Cedar Clinic</h2>
              <ul className="space-y-2.5 text-sm text-slate-600">
                {sections.whyChoose.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <ShieldCheck className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {sections.maintenanceTips.length > 0 && (
            <div className="rounded-2xl border bg-white p-6 shadow-sm space-y-3">
              <h2 className="font-display text-xl md:text-2xl font-bold text-primary">How to Maintain Your Results</h2>
              <ul className="space-y-2.5 text-sm text-slate-600">
                {sections.maintenanceTips.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Sparkles className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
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
            {t("servicePage.ctaHeading", { name: displayName })}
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
              <a href="tel:+96599481111">
                <Phone className="h-4 w-4" />
                +965 9948 1111
              </a>
            </Button>
          </div>
        </div>
      </section>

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
                  to="/services/dental/$slug"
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
        </>
      )}
    </div>
  );
}
