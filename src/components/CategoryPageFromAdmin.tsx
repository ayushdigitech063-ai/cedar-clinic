import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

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

export async function categoryLoader(catSlug: string) {
  const { data } = await supabase
    .from("services")
    .select("name,seo_title,content")
    .ilike("slug", `__cat_%${catSlug.slice(0, 4)}%`)
    .limit(1)
    .maybeSingle();
  return data ?? null;
}

export function categoryHead({ loaderData }: { loaderData: Awaited<ReturnType<typeof categoryLoader>> | undefined }) {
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
}

export function CategoryPageFromAdmin({ catSlug, title }: { catSlug: string; title: string }) {
  const [html, setHtml] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    supabase
      .from("services")
      .select("content")
      .ilike("slug", `__cat_%${catSlug.slice(0, 4)}%`)
      .limit(1)
      .maybeSingle()
      .then(({ data }) => {
        if (!active) return;
        try {
          const parsed = data?.content ? JSON.parse(data.content) : null;
          setHtml(typeof parsed?.fullPageContent === "string" ? parsed.fullPageContent.trim() : "");
        } catch {
          setHtml("");
        }
      });
    return () => {
      active = false;
    };
  }, [catSlug]);

  if (html === null) {
    return <div className="min-h-[50vh] flex items-center justify-center text-slate-400 text-sm">Loading...</div>;
  }

  if (!html) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center px-4 text-center">
        <h1 className="text-2xl font-semibold text-slate-900">{title}</h1>
        <p className="mt-2 text-sm text-slate-500">Content will appear here once added from Admin.</p>
      </div>
    );
  }

  const cleanHtml = (() => {
    if (!html) return "";
    const styleMatches = html.match(/<style[\s\S]*?<\/style>/gi)?.join("\n") ?? "";
    const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
    if (bodyMatch) return `${styleMatches}\n${bodyMatch[1]}`;
    return html;
  })();

  return <div className="w-full bg-white text-slate-900" dangerouslySetInnerHTML={{ __html: cleanHtml }} />;
}
