import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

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
