import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { useTranslation } from "react-i18next";

export function formatStatNumber(value: number, lang: string): string {
  return value.toLocaleString(lang.startsWith("ar") ? "ar-EG" : "en-US");
}

export function AnimatedCounter({
  to,
  duration = 1.5,
  suffix = "",
  prefix = "",
  className,
}: {
  to: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
  className?: string;
}) {
  const { i18n } = useTranslation();
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.1, margin: "0px 0px -10% 0px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / (duration * 1000));
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(eased * to));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formatStatNumber(value, i18n.resolvedLanguage ?? i18n.language)}
      {suffix}
    </span>
  );
}
