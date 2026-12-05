import { useState } from "react";
import { Check } from "lucide-react";
import { useTranslation } from "react-i18next";
import { SUPPORTED_LANGUAGES } from "@/i18n";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import saudiFlag from "@/assets/saudi-flag.svg.asset.json";
import ukFlag from "@/assets/uk-flag.svg.asset.json";

export function FloatingLanguageSwitcher() {
  const [open, setOpen] = useState(false);
  const { i18n, t } = useTranslation();
  const current = (i18n.resolvedLanguage || "en").slice(0, 2);
  const switchLabel = current === "ar" ? "Switch to English" : "Switch to Arabic";

  return (
    <div className="fixed bottom-36 right-5 z-[60] md:hidden">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            size="icon"
            variant="ghost"
            aria-label={switchLabel}
            title={switchLabel}
            className="h-12 w-12 rounded-full shadow-lg overflow-hidden bg-background p-0 hover:bg-background"
          >
            <img
              src={current === "ar" ? ukFlag.url : saudiFlag.url}
              alt=""
              aria-hidden="true"
              className="h-full w-full object-cover"
            />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          side="left"
          align="end"
          sideOffset={12}
          collisionPadding={12}
          aria-label={t("nav.language")}
          className="z-[70] w-48 max-h-[var(--radix-popover-content-available-height)] overflow-y-auto overscroll-contain p-1 md:hidden"
        >
          {SUPPORTED_LANGUAGES.map(({ code, label }) => (
            <Button
              key={code}
              variant="ghost"
              dir={code === "ar" ? "rtl" : "ltr"}
              lang={code}
              aria-pressed={current === code}
              onClick={() => {
                void i18n.changeLanguage(code);
                setOpen(false);
              }}
              className="h-11 w-full justify-between rounded-sm px-3 text-popover-foreground"
            >
              <span>{label}</span>
              {current === code && <Check className="text-primary" aria-hidden="true" />}
            </Button>
          ))}
        </PopoverContent>
      </Popover>
    </div>
  );
}