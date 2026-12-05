import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Phone, Mail, MapPin } from "lucide-react";
import { useTranslation } from "react-i18next";
import logoAsset from "@/assets/logo-v5.png.asset.json";

export function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="bg-secondary/40">
      <div className="container-x py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-1 flex flex-col items-center text-center">
          <Link to="/" className="inline-flex items-center gap-2 group">
            <div className="relative overflow-hidden rounded-xl bg-primary px-4 py-3 shadow-md shadow-foreground/10 group-hover:shadow-lg group-hover:shadow-foreground/15 transition-all duration-300">
              <img
                src={logoAsset.url}
                alt="Cedar Clinic"
                width={296}
                height={179}
                loading="lazy"
                decoding="async"
                className="relative h-16 md:h-20 w-auto object-contain"
              />
            </div>
          </Link>
          <p className="mt-4 text-sm text-muted-foreground max-w-xs">{t("footer.tagline")}</p>
        </div>
        <div>
          <h4 className="text-sm font-medium tracking-wide uppercase text-foreground/80">
            {t("footer.services")}
          </h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>
              <Link to="/dental" className="hover:text-foreground">
                {t("nav.dental")}
              </Link>
            </li>
            <li>
              <Link to="/dermatology" className="hover:text-foreground">
                {t("nav.dermatology")}
              </Link>
            </li>
            <li>
              <Link to="/internal-medicine" className="hover:text-foreground">
                {t("nav.internalMedicine")}
              </Link>
            </li>
            <li>
              <Link to="/gynecology" className="hover:text-foreground">
                {t("nav.gynecology")}
              </Link>
            </li>
            <li className="flex items-center justify-between gap-2">
              <span>{t("footer.plasticSurgery")}</span>
              <span className="text-[10px] uppercase tracking-wide bg-muted text-muted-foreground px-1.5 py-0.5 rounded-full">
                {t("comingSoon")}
              </span>
            </li>
            <li className="flex items-center justify-between gap-2">
              <span>{t("footer.pediatric")}</span>
              <span className="text-[10px] uppercase tracking-wide bg-muted text-muted-foreground px-1.5 py-0.5 rounded-full">
                {t("comingSoon")}
              </span>
            </li>
            <li>
              <Link to="/cardiology" className="hover:text-foreground">
                {t("footer.cardiology")}
              </Link>
            </li>
            <li className="flex items-center justify-between gap-2">
              <span>{t("footer.psychiatry")}</span>
              <span className="text-[10px] uppercase tracking-wide bg-muted text-muted-foreground px-1.5 py-0.5 rounded-full">
                {t("comingSoon")}
              </span>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-medium tracking-wide uppercase text-foreground/80">
            {t("footer.clinic")}
          </h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>
              <Link to="/doctors" className="hover:text-foreground">
                {t("footer.ourDoctors")}
              </Link>
            </li>
            <li>
              <Link to="/blog" className="hover:text-foreground">
                {t("nav.blog")}
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-foreground">
                {t("nav.contact")}
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-medium tracking-wide uppercase text-foreground/80">
            {t("footer.visit")}
          </h4>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-2">
              <MapPin className="h-4 w-4 mt-0.5 shrink-0" /> {t("footer.address")}
            </li>
            <li className="flex gap-2">
              <Phone className="h-4 w-4 mt-0.5 shrink-0" />{" "}
              <a
                href="tel:+96599481111"
                className="hover:text-foreground whitespace-pre-line"
                dir="ltr"
              >
                +965 9948 1111{"\n"}+965 6073 7111{"\n"}+965 6047 1111
              </a>
            </li>
            <li className="flex gap-2">
              <Mail className="h-4 w-4 mt-0.5 shrink-0" />{" "}
              <a href="mailto:cedar_clinic@hotmail.com" className="hover:text-foreground" dir="ltr">
                cedar_clinic@hotmail.com
              </a>
            </li>
          </ul>
          <div className="mt-6">
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
              {t("footer.followUs")}
            </p>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>
                <a
                  href="https://www.facebook.com/profile.php?id=100093148119626"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-foreground transition"
                >
                  <Facebook className="h-4 w-4 text-primary" /> Cedar Clinic Kuwait
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/cedardentalkuwait?igsh=OGQ5ZDc2ODk2ZA=="
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-foreground transition"
                >
                  <Instagram className="h-4 w-4 text-primary" /> {t("footer.dentistry")}
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/cedarclinickuwait/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-foreground transition"
                >
                  <Instagram className="h-4 w-4 text-primary" /> {t("footer.dermatologyLabel")}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-border/60">
        <div className="container-x py-5 text-xs text-muted-foreground flex flex-wrap justify-between gap-2">
          <span>
            © {new Date().getFullYear()} Cedar Clinic. {t("footer.rights")}
          </span>
          <span>{t("footer.location")}</span>
        </div>
      </div>
    </footer>
  );
}
