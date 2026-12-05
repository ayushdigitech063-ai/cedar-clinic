import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Check } from "lucide-react";
import { SUPPORTED_LANGUAGES } from "@/i18n";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import flagEn from "@/assets/flag-en.webp.asset.json";
import flagFr from "@/assets/flag-fr.webp.asset.json";
import flagAr from "@/assets/flag-ar.webp.asset.json";
import flagEs from "@/assets/flag-es.webp.asset.json";

const FLAGS: Record<string, string> = {
  en: flagEn.url,
  fr: flagFr.url,
  ar: flagAr.url,
  es: flagEs.url,
};

export function LanguageSwitcher({ variant = "header" }: { variant?: "header" | "mobile" }) {
  const { i18n, t } = useTranslation();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const current = (i18n.resolvedLanguage || "en").slice(0, 2);

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  function pick(code: string) {
    i18n.changeLanguage(code);
    setOpen(false);
  }

  return (
    <div ref={wrapRef} className={cn("relative", variant === "mobile" && "w-full")}>
      <Button
        variant="ghost"
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={t("nav.language")}
        aria-expanded={open}
        aria-controls={`language-options-${variant}`}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-background/60 text-sm text-foreground hover:bg-accent/50 transition",
          variant === "header" ? "px-3 py-1.5" : "w-full justify-between px-4 py-2.5",
        )}
      >
        <span className="inline-flex items-center gap-1.5">
          {FLAGS[current] && (
            <img
              src={FLAGS[current]}
              alt=""
              width={20}
              height={16}
              loading="lazy"
              decoding="async"
              className="h-4 w-5 rounded-sm object-cover"
            />
          )}
          <span className="uppercase font-medium">{current}</span>
        </span>
      </Button>
      {open && (
        <div id={`language-options-${variant}`} className={cn(
          "z-50 mt-2 min-w-[180px] rounded-lg border border-border bg-popover shadow-lg py-1",
          variant === "header" ? "absolute end-0" : "relative w-full",
        )}>
          {SUPPORTED_LANGUAGES.map((l) => (
            <Button
              variant="ghost"
              key={l.code}
              onClick={() => pick(l.code)}
              className="flex h-11 w-full items-center justify-between gap-2 rounded-none px-3 py-2 text-sm hover:bg-accent/50 text-foreground"
              dir={l.code === "ar" ? "rtl" : "ltr"}
            >
              <span className="inline-flex items-center gap-2">
                {FLAGS[l.code] && (
                  <img
                    src={FLAGS[l.code]}
                    alt=""
                    className="h-4 w-5 rounded-sm object-cover"
                  />
                )}
                <span>{l.label}</span>
              </span>
              {current === l.code && <Check className="h-4 w-4 text-primary" />}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}
