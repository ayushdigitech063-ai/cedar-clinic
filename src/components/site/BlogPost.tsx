import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import { getPostContent, type PostKey } from "@/content/blog-posts";

export function BlogPost({ postKey, categoryKey, image, imageAlt }: { postKey: PostKey; categoryKey: string; image?: string; imageAlt?: string }) {
  const { t, i18n } = useTranslation();
  const locale = (i18n.resolvedLanguage || i18n.language || "en").split("-")[0];
  const isRtl = locale === "ar";
  const post = getPostContent(postKey, locale);

  return (
    <div lang={locale} dir={isRtl ? "rtl" : "ltr"} className={isRtl ? "text-right" : undefined}>
      <section className="container-x pt-16 pb-8 md:pt-24 md:pb-10">
        <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> {t("blog.eyebrow")}
        </Link>
        <p className="mt-8 text-xs uppercase tracking-[0.18em] text-primary/80">{t(`blog.categories.${categoryKey}`)}</p>
        <h1 className="mt-4 font-display text-4xl md:text-5xl text-foreground max-w-3xl leading-[1.1]">
          {post.title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{post.intro}</p>
        {image ? (
          <img src={image} alt={imageAlt ?? ""} className="mt-10 w-full max-w-3xl aspect-[4/3] object-cover object-top rounded-2xl" />
        ) : null}
      </section>

      <article className="container-x pb-16 max-w-3xl prose-blog">
        <div className="space-y-5 text-foreground/85 leading-relaxed">
          {post.blocks.map((block, i) => {
            if (block.type === "h2") {
              return (
                <h2 key={i} className="font-display text-2xl md:text-3xl text-foreground mt-10 mb-3">
                  {block.text}
                </h2>
              );
            }
            if (block.type === "ul") {
              return (
                <ul key={i} className={`list-disc space-y-2 ${isRtl ? "pr-6" : "pl-6"}`}>
                  {block.items.map((item, j) => (
                    <li key={j}>
                      {item.lead ? <strong>{item.lead}</strong> : null}
                      {item.lead ? " " : null}
                      {item.text}
                    </li>
                  ))}
                </ul>
              );
            }
            if (block.type === "link") {
              return (
                <p key={i}>
                  {block.text}
                  <Link to={block.to as "/blog"} className="text-primary underline underline-offset-4">
                    {block.linkText}
                  </Link>
                  {block.after}
                </p>
              );
            }
            return <p key={i}>{block.text}</p>;
          })}
        </div>

        <div className="mt-12 rounded-2xl border border-border bg-secondary/40 p-6 md:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="font-display text-xl text-foreground">Ready to book?</p>
            <p className="text-sm text-muted-foreground mt-1">Salmiya, Kuwait. Sat to Thu, 9am to 9pm.</p>
          </div>
          <Link to="/book" className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3 text-sm font-medium">
            Book appointment <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </article>
    </div>
  );
}
