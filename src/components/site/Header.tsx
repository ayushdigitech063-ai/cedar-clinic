import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import logoAsset from "@/assets/logo-v5.png.asset.json";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { supabase } from "@/integrations/supabase/client";

const serviceColors: Record<string, { active: string; hover: string }> = {
  "/dental": {
    active: "bg-[#2DB89A] text-slate-900",
    hover:
      "hover:bg-[#2DB89A] focus:bg-[#2DB89A] data-[highlighted]:bg-[#2DB89A] hover:text-slate-900 focus:text-slate-900 data-[highlighted]:text-slate-900",
  },
  "/dermatology": {
    active: "bg-[#E8927C] text-slate-900",
    hover:
      "hover:bg-[#E8927C] focus:bg-[#E8927C] data-[highlighted]:bg-[#E8927C] hover:text-slate-900 focus:text-slate-900 data-[highlighted]:text-slate-900",
  },
  "/internal-medicine": {
    active: "bg-[#3B82C4] text-white",
    hover:
      "hover:bg-[#3B82C4] focus:bg-[#3B82C4] data-[highlighted]:bg-[#3B82C4] hover:text-white focus:text-white data-[highlighted]:text-white",
  },
  "/gynecology": {
    active: "bg-[#D6568C] text-white",
    hover:
      "hover:bg-[#D6568C] focus:bg-[#D6568C] data-[highlighted]:bg-[#D6568C] hover:text-white focus:text-white data-[highlighted]:text-white",
  },
  "/plastic-surgery": {
    active: "bg-[#9B85C4] text-white",
    hover:
      "hover:bg-[#9B85C4] focus:bg-[#9B85C4] data-[highlighted]:bg-[#9B85C4] hover:text-white focus:text-white data-[highlighted]:text-white",
  },
  "/pediatric": {
    active: "bg-[#E8B84B] text-slate-900",
    hover:
      "hover:bg-[#E8B84B] focus:bg-[#E8B84B] data-[highlighted]:bg-[#E8B84B] hover:text-slate-900 focus:text-slate-900 data-[highlighted]:text-slate-900",
  },
  "/cardiology": {
    active: "bg-[#D64545] text-white",
    hover:
      "hover:bg-[#D64545] focus:bg-[#D64545] data-[highlighted]:bg-[#D64545] hover:text-white focus:text-white data-[highlighted]:text-white",
  },
  "/psychiatry": {
    active: "bg-[#5B5FBF] text-white",
    hover:
      "hover:bg-[#5B5FBF] focus:bg-[#5B5FBF] data-[highlighted]:bg-[#5B5FBF] hover:text-white focus:text-white data-[highlighted]:text-white",
  },
};

export function Header() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const closeTimer = useState<{ current: ReturnType<typeof setTimeout> | null }>({ current: null })[0];

  const openServices = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setServicesOpen(true);
  };
  const closeServices = () => {
    closeTimer.current = setTimeout(() => setServicesOpen(false), 150);
  };
  const [subsByRoute, setSubsByRoute] = useState<Record<string, { id: string; name: string; slug: string }[]>>({});

  useEffect(() => {
    let active = true;
    async function loadAllSubs() {
      const [{ data: cats }, { data: svcs }] = await Promise.all([
        supabase.from("categories").select("id,name"),
        supabase.from("services").select("id,name,slug,category_id").not("slug", "is", null).order("sort_order"),
      ]);
      if (!active || !cats || !svcs) return;
      const routeForCat = (name: string) => {
        const n = name.toLowerCase();
        if (n.includes("dent")) return "/dental";
        if (n.includes("derm")) return "/dermatology";
        if (n.includes("internal")) return "/internal-medicine";
        if (n.includes("gyn")) return "/gynecology";
        if (n.includes("cardio")) return "/cardiology";
        return `/${n.replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
      };
      const catRouteMap = new Map(cats.map((c) => [c.id, routeForCat(c.name)]));
      const grouped: Record<string, { id: string; name: string; slug: string }[]> = {};
      for (const s of svcs) {
        if (!s.slug || s.slug.startsWith("__cat_")) continue;
        const route = catRouteMap.get(s.category_id);
        if (!route) continue;
        (grouped[route] ??= []).push({ id: s.id, name: s.name, slug: s.slug });
      }
      setSubsByRoute(grouped);
    }
    loadAllSubs();
    return () => { active = false; };
  }, []);
  const [scrolled, setScrolled] = useState(false);
  const { t } = useTranslation();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const transparent = isHome && !scrolled && !open;

  const mainNav = [
    { to: "/doctors", label: t("nav.doctors") },
    { to: "/blog", label: t("nav.blog") },
    { to: "/contact", label: t("nav.contact") },
  ] as const;

  const services = [
    { to: "/dental", label: t("nav.dental") },
    { to: "/dermatology", label: t("nav.dermatology") },
    { to: "/internal-medicine", label: t("nav.internalMedicine") },
    { to: "/gynecology", label: t("nav.gynecology") },
    { to: "/cardiology", label: t("nav.cardiology") },
    { label: t("nav.plasticSurgery"), comingSoon: true },
    { label: t("nav.pediatric"), comingSoon: true },
    { label: t("nav.psychiatry"), comingSoon: true },
  ] as const;

  const servicePaths = [
    "/dental",
    "/dermatology",
    "/internal-medicine",
    "/gynecology",
    "/cardiology",
  ];
  const isServicesActive = servicePaths.some((p) => pathname.startsWith(p));

  const navLinkClasses = (active?: boolean) =>
    cn(
      "transition-colors",
      transparent
        ? active
          ? "text-white font-medium"
          : "text-white/85 hover:text-white"
        : active
          ? "text-white font-medium"
          : "text-white/80 hover:text-white",
    );

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-all duration-300",
        transparent
          ? "bg-transparent"
          : "backdrop-blur-md bg-primary/95 border-b border-primary-foreground/10 shadow-sm",
      )}
    >
      <div
        className={cn(
          "header-x grid grid-cols-[1fr_auto_1fr] items-center transition-all duration-300",
          scrolled ? "h-14" : "h-16 md:h-20",
        )}
      >
        <Link
          to="/"
          className="flex items-center group justify-self-start"
          onClick={() => setOpen(false)}
          aria-label={t("nav.home")}
        >
          <div
            className={cn(
              "relative overflow-hidden rounded-xl transition-all duration-300",
              scrolled ? "px-2.5 py-1.5" : "px-3 py-2",
              transparent
                ? "bg-transparent shadow-none"
                : "bg-primary shadow-md shadow-foreground/10 group-hover:shadow-lg group-hover:shadow-foreground/15",
            )}
          >
            <img
              src={logoAsset.url}
              alt="Cedar Clinic"
              width={296}
              height={179}
              fetchPriority="high"
              decoding="async"
              className={cn(
                "relative w-auto object-contain transition-all duration-300",
                scrolled ? "h-11 md:h-12" : "h-14 md:h-16",
              )}
            />
          </div>
        </Link>

        <nav className="hidden lg:flex items-center justify-center gap-12 xl:gap-14 text-sm">
          <div
            onMouseEnter={openServices}
            onMouseLeave={closeServices}
          >
          <DropdownMenu open={servicesOpen} onOpenChange={setServicesOpen} modal={false}>
            <DropdownMenuTrigger asChild>
              <button
                className={cn(
                  "flex items-center gap-1 focus:outline-none",
                  navLinkClasses(isServicesActive),
                )}
              >
                {t("nav.services")}
                <ChevronDown className="h-4 w-4" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="start"
              className="w-56"
              onMouseEnter={openServices}
              onMouseLeave={closeServices}
            >
              <DropdownMenuGroup>
                {services.map((s) => {
                  if ("comingSoon" in s) {
                    return (
                      <DropdownMenuItem
                        key={s.label}
                        disabled
                        className="flex items-center justify-between opacity-70"
                      >
                        <span>{s.label}</span>
                        <span className="text-[10px] uppercase tracking-wide bg-muted text-muted-foreground px-1.5 py-0.5 rounded-full">
                          {t("comingSoon")}
                        </span>
                      </DropdownMenuItem>
                    );
                  }
                  const color = serviceColors[s.to];
                  const isActive = !!color && pathname === s.to;
                  const subs = subsByRoute[s.to] ?? [];
                  if (subs.length > 0) {
                    return (
                      <DropdownMenuSub key={s.to}>
                        <DropdownMenuSubTrigger className={cn("cursor-pointer", color?.hover, isActive && color?.active)}>
                          <Link to={s.to} className="w-full">{s.label}</Link>
                        </DropdownMenuSubTrigger>
                        <DropdownMenuSubContent className="w-60 max-h-80 overflow-y-auto">
                          {subs.map((sub) => (
                            <DropdownMenuItem key={sub.id} asChild className="cursor-pointer">
                              <Link to="/services/$category/$slug" params={{ category: s.to.slice(1), slug: sub.slug }}>{sub.name}</Link>
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuSubContent>
                      </DropdownMenuSub>
                    );
                  }
                  return (
                    <DropdownMenuItem
                      key={s.to}
                      asChild
                      className={cn("cursor-pointer", color?.hover, isActive && color?.active)}
                    >
                      <Link to={s.to}>{s.label}</Link>
                    </DropdownMenuItem>
                  );
                })}
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
          </div>

          {mainNav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className={navLinkClasses()}
              activeProps={{ className: navLinkClasses(true) }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-3 justify-self-end">
          <div className="hidden lg:flex items-center gap-3">
            <LanguageSwitcher />
            <Link
              to="/book"
              className="inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground px-5 py-2 text-sm font-medium hover:opacity-90 transition"
            >
              {t("nav.booking")}
            </Link>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="header-menu-toggle lg:hidden h-12 w-12 shrink-0 rounded-full [&_svg]:size-7"
            onClick={() => setOpen(!open)}
            aria-label={t("nav.menu")}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? <X strokeWidth={3} aria-hidden="true" /> : <Menu strokeWidth={3} aria-hidden="true" />}
          </Button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="mobile-navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
            className={cn(
              "lg:hidden overflow-y-auto overscroll-contain border-t border-border/60 bg-background pb-[env(safe-area-inset-bottom)]",
              scrolled ? "max-h-[calc(100dvh-3.5rem)]" : "max-h-[calc(100dvh-4rem)] md:max-h-[calc(100dvh-5rem)]",
            )}
          >
            <div className="container-x py-4 flex flex-col gap-2">
              <button
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                className="flex items-center justify-between py-2 text-foreground"
              >
                {t("nav.services")}
                <ChevronDown
                  className={cn("h-4 w-4 transition-transform", mobileServicesOpen && "rotate-180")}
                />
              </button>
              <AnimatePresence initial={false}>
                {mobileServicesOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="overflow-hidden"
                  >
                    <div className="flex flex-col gap-1 pl-4 border-l border-border/60">
                      {services.map((s) => {
                        if ("comingSoon" in s) {
                          return (
                            <span
                              key={s.label}
                              className="py-2 text-muted-foreground flex items-center justify-between"
                            >
                              {s.label}
                              <span className="text-[10px] uppercase tracking-wide bg-muted text-muted-foreground px-2 py-0.5 rounded-full">
                                {t("comingSoon")}
                              </span>
                            </span>
                          );
                        }
                        const color = serviceColors[s.to];
                        const isActive = !!color && pathname === s.to;
                        return (
                          <div key={s.to} className="flex flex-col">
                            <Link
                              to={s.to}
                              onClick={() => setOpen(false)}
                              className={cn(
                                "py-2 px-2 rounded-md transition-colors",
                                color?.hover,
                                isActive
                                  ? color?.active
                                  : "text-muted-foreground hover:text-foreground",
                              )}
                            >
                              {s.label}
                            </Link>
                            {(subsByRoute[s.to] ?? []).length > 0 && (
                              <div className="flex flex-col gap-1 pl-4 ml-2 border-l border-border/60 my-1">
                                {(subsByRoute[s.to] ?? []).map((sub) => (
                                  <Link
                                    key={sub.id}
                                    to="/services/$category/$slug"
                                    params={{ category: s.to.slice(1), slug: sub.slug }}
                                    onClick={() => setOpen(false)}
                                    className="py-1.5 px-2 text-sm text-muted-foreground hover:text-foreground rounded-md"
                                  >
                                    {sub.name}
                                  </Link>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {mainNav.map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  onClick={() => setOpen(false)}
                  className="py-2 text-foreground"
                >
                  {n.label}
                </Link>
              ))}

              <div className="hidden md:block">
                <LanguageSwitcher variant="mobile" />
              </div>
              <Link
                to="/book"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground px-5 py-2.5 text-sm font-medium"
              >
                {t("nav.booking")}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
