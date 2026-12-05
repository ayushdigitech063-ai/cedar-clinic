import type { ReactNode } from "react";
import { ScrollReveal } from "./ScrollReveal";

export function PageHero({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  children?: ReactNode;
}) {
  return (
    <section className="container-x pt-16 pb-12 md:pt-24 md:pb-16">
      <ScrollReveal>
        <p className="text-xs uppercase tracking-[0.18em] text-primary/80">{eyebrow}</p>
      </ScrollReveal>
      <ScrollReveal delay={0.1}>
        <h1 className="mt-4 font-display text-4xl md:text-6xl text-foreground max-w-3xl leading-[1.05]">
          {title}
        </h1>
      </ScrollReveal>
      <ScrollReveal delay={0.2}>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{intro}</p>
      </ScrollReveal>
      {children && (
        <ScrollReveal delay={0.3}>
          <div className="mt-8">{children}</div>
        </ScrollReveal>
      )}
    </section>
  );
}

