import type { ErrorComponentProps } from "@tanstack/react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { I18nextProvider, useTranslation } from "react-i18next";

import appCss from "../styles.css?url";
import { createSiteI18n, syncClientLanguage } from "../i18n";
import { Header } from "../components/site/Header";
import { Footer } from "../components/site/Footer";
import { FloatingContact } from "../components/site/FloatingContact";
import { FloatingLanguageSwitcher } from "../components/site/FloatingLanguageSwitcher";

function NotFoundComponent() {
  const { t } = useTranslation();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">{t("notFound.title")}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{t("notFound.body")}</p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {t("notFound.goHome")}
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  const { t } = useTranslation();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">{t("error.title")}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{t("error.body")}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {t("error.tryAgain")}
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            {t("error.goHome")}
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: ({ matches }) => {
    const pathname = matches[matches.length - 1]?.pathname ?? "/";
    const normalizedPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
    const canonicalUrl = `https://cedarclinic.net${normalizedPath}`;

    return {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "robots", content: "index, follow" },
        { title: "Cedar Clinic — Modern Medical Care in Salmiya, Kuwait" },
        { name: "description", content: "Dental, dermatology, internal medicine, and gynecology under one calm roof in Salmiya. Rated 4.8 on Google." },
        { property: "og:site_name", content: "Cedar Clinic" },
        { property: "og:url", content: canonicalUrl },
        { property: "og:title", content: "Cedar Clinic — Modern Medical Care in Salmiya, Kuwait" },
        { property: "og:description", content: "Dental, dermatology, internal medicine, and gynecology under one calm roof in Salmiya. Rated 4.8 on Google." },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: "Cedar Clinic — Modern Medical Care in Salmiya, Kuwait" },
        { name: "twitter:description", content: "Dental, dermatology, internal medicine, and gynecology under one calm roof in Salmiya. Rated 4.8 on Google." },
      ],
      links: [
        { rel: "canonical", href: canonicalUrl },
        { rel: "preconnect", href: "https://pyandpnzdaujpamrpwog.supabase.co", crossOrigin: "anonymous" },
        { rel: "dns-prefetch", href: "https://pyandpnzdaujpamrpwog.supabase.co" },
        { rel: "preconnect", href: "https://storage.googleapis.com", crossOrigin: "anonymous" },
        { rel: "stylesheet", href: appCss },
        { rel: "icon", type: "image/png", href: "/favicon.png" },
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "MedicalClinic",
            name: "Cedar Clinic",
            url: "https://cedarclinic.net",
            logo: "https://cedarclinic.net/favicon.png",
            description: "Dental, dermatology, internal medicine, gynecology, and cardiology under one calm roof in Salmiya, Kuwait.",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Salmiya",
              addressCountry: "KW",
            },
            medicalSpecialty: [
              "Dentistry",
              "Dermatology",
              "InternalMedicine",
              "Gynecologic",
              "Cardiovascular",
            ],
          }),
        },
      ],
    };
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const [instance] = useState(createSiteI18n);
  return <I18nextProvider i18n={instance}><RootDocument>{children}</RootDocument></I18nextProvider>;
}

function RootDocument({ children }: { children: ReactNode }) {
  const { i18n } = useTranslation();
  const lang = (i18n.resolvedLanguage || "en").slice(0, 2);
  const dir = lang === "ar" ? "rtl" : "ltr";

  return (
    <html lang={lang} dir={dir}>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const { i18n } = useTranslation();
  useEffect(() => syncClientLanguage(i18n), [i18n]);
  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
        <FloatingContact />
        <FloatingLanguageSwitcher />
      </div>
    </QueryClientProvider>
  );
}
