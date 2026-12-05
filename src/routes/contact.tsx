import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { PageHero } from "@/components/site/PageHero";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Cedar Clinic — Salmiya, Kuwait" },
      { name: "description", content: "Visit Cedar Clinic in Salmiya. Call +965 9948 1111 or email cedar_clinic@hotmail.com." },
      { property: "og:title", content: "Contact — Cedar Clinic" },
      { property: "og:description", content: "Salmiya 20002, Kuwait. +965 9948 1111." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const { t } = useTranslation();
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const mapSrc = "https://www.google.com/maps?q=Cedar+Clinic+Salmiya+Kuwait&output=embed";
  const directionsHref = "https://www.google.com/maps/dir/?api=1&destination=Cedar+Clinic+Salmiya+Kuwait";

  return (
    <>
      <PageHero
        eyebrow={t("contact.eyebrow")}
        title={t("contact.title")}
        intro={t("contact.intro")}
      />

      <section className="container-x pb-12">
        <div className="rounded-2xl border border-border/60 bg-card p-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
          <div className="flex gap-3"><MapPin className="h-5 w-5 text-primary shrink-0" /><span>{t("contact.addressLine1")}<br />{t("contact.country")}</span></div>
          <div className="flex gap-3"><Phone className="h-5 w-5 text-primary shrink-0" /><a href="tel:+96599481111" className="hover:text-primary whitespace-pre-line" dir="ltr">+965 9948 1111{"\n"}+965 6073 7111{"\n"}+965 6047 1111</a></div>
          <div className="flex gap-3"><Mail className="h-5 w-5 text-primary shrink-0" /><a href="mailto:cedar_clinic@hotmail.com" className="hover:text-primary break-all" dir="ltr">cedar_clinic@hotmail.com</a></div>
          <div className="flex gap-3"><Clock className="h-5 w-5 text-primary shrink-0" /><span className="whitespace-pre-line">{t("contact.hours")}</span></div>
        </div>
      </section>

      <section className="container-x pb-24 grid lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-border/60 bg-card overflow-hidden flex flex-col min-h-[480px]">
          <iframe
            title={t("contact.mapTitle")}
            src={mapSrc}
            className="w-full flex-1 min-h-[420px] border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <div className="p-4 flex items-center justify-between text-sm border-t border-border/60">
            <span className="text-muted-foreground">{t("contact.mapCaption")}</span>
            <a href={directionsHref} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{t("contact.directions")}</a>
          </div>
        </div>

        <form
          className="rounded-2xl border border-border/60 bg-card p-6 md:p-8"
          onSubmit={async (e) => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget);
            setError(null);
            setSending(true);
            try {
              const { data, error } = await supabase.functions.invoke("send-contact-message", {
                body: {
                  name: String(fd.get("name") ?? ""),
                  email: String(fd.get("email") ?? ""),
                  phone: String(fd.get("phone") ?? ""),
                  service: String(fd.get("service") ?? ""),
                  message: String(fd.get("message") ?? ""),
                },
              });
              if (error || !(data as { ok?: boolean } | null)?.ok) throw new Error("send failed");
              setSent(true);
            } catch {
              setError(t("contact.sendError", "Could not send your message. Please call us or email us directly."));
            } finally {
              setSending(false);
            }
          }}
        >
          <h3 className="font-display text-2xl">{t("contact.formTitle")}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{t("contact.formSubtitle")}</p>

          {sent ? (
            <div className="mt-8 rounded-xl bg-accent/40 border border-border p-6 text-center">
              <p className="font-display text-xl">{t("contact.sentTitle")}</p>
              <p className="mt-2 text-sm text-muted-foreground">{t("contact.sentBody")}</p>
            </div>
          ) : (
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Field label={t("contact.name")} name="name" required />
              <Field label={t("contact.phone")} name="phone" type="tel" />
              <Field label={t("contact.email")} name="email" type="email" required className="sm:col-span-2" />
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium mb-1.5">{t("contact.service")}</label>
                <select name="service" className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring">
                  <option>{t("contact.serviceOptions.dental")}</option>
                  <option>{t("contact.serviceOptions.dermatology")}</option>
                  <option>{t("contact.serviceOptions.internal")}</option>
                  <option>{t("contact.serviceOptions.gynecology")}</option>
                  <option>{t("contact.serviceOptions.other")}</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium mb-1.5">{t("contact.message")}</label>
                <textarea name="message" required maxLength={2000} rows={5} className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring resize-none" />
              </div>
              {error && <p className="sm:col-span-2 text-sm text-destructive">{error}</p>}
              <div className="sm:col-span-2">
                <button type="submit" disabled={sending} className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3 text-sm font-medium hover:opacity-90 transition disabled:opacity-60">
                  <Send className="h-4 w-4" /> {sending ? "..." : t("contact.send")}
                </button>
              </div>
            </div>
          )}
        </form>
      </section>
    </>
  );
}

function Field({ label, name, type = "text", required = false, className = "" }: { label: string; name: string; type?: string; required?: boolean; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={name} className="block text-sm font-medium mb-1.5">{label}{required && <span className="text-primary"> *</span>}</label>
      <input id={name} name={name} type={type} required={required} className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring" />
    </div>
  );
}
