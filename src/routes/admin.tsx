import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [
    { name: "robots", content: "noindex, nofollow" },
    { title: "Admin — Cedar Clinic" },
    { name: "description", content: "Manage Cedar Clinic appointments, specialties, services, and doctor schedules." },
    { property: "og:title", content: "Admin — Cedar Clinic" },
    { property: "og:description", content: "Manage Cedar Clinic appointments, specialties, services, and doctor schedules." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: AdminPage,
});

type Tab = "appointments" | "categories" | "services" | "doctors";

function AdminPage() {
  const nav = useNavigate();
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [tab, setTab] = useState<Tab>("appointments");
  const [email, setEmail] = useState<string>("");

  useEffect(() => {
    (async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) { nav({ to: "/auth" }); return; }
      setEmail(session.user.email ?? "");
      const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", session.user.id);
      const admin = (roles ?? []).some((r) => r.role === "admin");
      setIsAdmin(admin);
      setLoading(false);
    })();
  }, [nav]);

  if (loading) return <div className="p-10 text-center text-sm text-muted-foreground">Loading...</div>;

  if (!isAdmin) {
    return (
      <div className="container-x py-12 max-w-xl">
        <div className="rounded-2xl bg-white p-8 shadow-sm">
          <h1 className="font-display text-2xl mb-2">Admin access required</h1>
          <p className="text-sm text-muted-foreground mb-4">
            Signed in as <b>{email}</b>, but your account doesn't have the <code>admin</code> role.
            Ask a database owner to add a row to <code>user_roles</code> with your user id and role <code>admin</code>.
          </p>
          <div className="flex gap-2">
            <button onClick={async () => { await supabase.auth.signOut(); nav({ to: "/auth" }); }} className="rounded-md border px-4 py-2 text-sm">Sign out</button>
            <Link to="/" className="rounded-md bg-[#1f6feb] text-white px-4 py-2 text-sm">Go home</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-x py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-3xl">Admin</h1>
        <button onClick={async () => { await supabase.auth.signOut(); nav({ to: "/auth" }); }} className="text-sm text-muted-foreground hover:text-foreground">Sign out</button>
      </div>
      <div className="flex gap-2 border-b mb-6">
        {(["appointments", "categories", "services", "doctors"] as Tab[]).map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={cn("px-4 py-2 text-sm capitalize border-b-2 -mb-px", tab === t ? "border-[#1f6feb] text-[#1f6feb]" : "border-transparent text-muted-foreground hover:text-foreground")}>
            {t}
          </button>
        ))}
      </div>
      {tab === "appointments" && <Appointments />}
      {tab === "categories" && <CategoriesAdmin />}
      {tab === "services" && <ServicesAdmin />}
      {tab === "doctors" && <DoctorsAdmin />}
    </div>
  );
}

type Appt = {
  id: string; date: string; time: string; patient_name: string; phone: string; email: string; status: string;
  category_id: string; service_id: string; doctor_id: string; created_at: string;
};

function Appointments() {
  const [rows, setRows] = useState<Appt[]>([]);
  const [cats, setCats] = useState<{ id: string; name: string }[]>([]);
  const [docs, setDocs] = useState<{ id: string; name: string }[]>([]);
  const [svcs, setSvcs] = useState<{ id: string; name: string; price: number | null; currency: string }[]>([]);
  const [fCat, setFCat] = useState(""); const [fDoc, setFDoc] = useState("");
  const [fDate, setFDate] = useState(""); const [fStatus, setFStatus] = useState("");

  async function load() {
    const { data } = await supabase.from("appointments").select("*").order("date", { ascending: false }).order("time");
    setRows((data ?? []) as Appt[]);
  }
  useEffect(() => {
    load();
    supabase.from("categories").select("id,name").then(({ data }) => setCats(data ?? []));
    supabase.from("doctors").select("id,name").then(({ data }) => setDocs(data ?? []));
    supabase.from("services").select("id,name,price,currency").then(({ data }) => setSvcs((data ?? []) as typeof svcs));
  }, []);

  const filtered = useMemo(() => rows.filter((r) =>
    (!fCat || r.category_id === fCat) &&
    (!fDoc || r.doctor_id === fDoc) &&
    (!fDate || r.date === fDate) &&
    (!fStatus || r.status === fStatus),
  ), [rows, fCat, fDoc, fDate, fStatus]);

  const name = (arr: { id: string; name: string }[], id: string) => arr.find((x) => x.id === id)?.name ?? "";

  async function setStatus(id: string, status: string) {
    await supabase.from("appointments").update({ status }).eq("id", id);
    load();
  }

  return (
    <div>
      <div className="flex flex-wrap gap-3 mb-4">
        <select value={fCat} onChange={(e) => setFCat(e.target.value)} className="rounded-md border px-3 py-2 text-sm">
          <option value="">All categories</option>{cats.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <select value={fDoc} onChange={(e) => setFDoc(e.target.value)} className="rounded-md border px-3 py-2 text-sm">
          <option value="">All doctors</option>{docs.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
        </select>
        <input type="date" value={fDate} onChange={(e) => setFDate(e.target.value)} className="rounded-md border px-3 py-2 text-sm" />
        <select value={fStatus} onChange={(e) => setFStatus(e.target.value)} className="rounded-md border px-3 py-2 text-sm">
          <option value="">All statuses</option>
          <option value="pending">pending</option><option value="confirmed">confirmed</option><option value="cancelled">cancelled</option>
        </select>
      </div>
      <div className="overflow-auto rounded-lg border bg-white">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-50 text-left">
            <tr><th className="p-3">Date</th><th className="p-3">Time</th><th className="p-3">Patient</th><th className="p-3">Contact</th><th className="p-3">Service</th><th className="p-3">Doctor</th><th className="p-3">Status</th><th className="p-3"></th></tr>
          </thead>
          <tbody>
            {filtered.map((r) => {
              const svc = svcs.find((s) => s.id === r.service_id);
              return (
                <tr key={r.id} className="border-t">
                  <td className="p-3">{r.date}</td><td className="p-3">{r.time}</td>
                  <td className="p-3">{r.patient_name}</td>
                  <td className="p-3 text-xs">{r.phone}<br/>{r.email}</td>
                  <td className="p-3">{svc?.name}{svc?.price != null && <span className="text-[#1f6feb]"> ({`${svc.currency}${Number(svc.price).toFixed(2)}` === "KD5.00" ? "\n" : `${svc.currency}${Number(svc.price).toFixed(2)}`})</span>}</td>
                  <td className="p-3">{name(docs, r.doctor_id)}</td>
                  <td className="p-3"><span className={cn("rounded px-2 py-0.5 text-xs",
                    r.status === "confirmed" && "bg-primary/15 text-primary",
                    r.status === "pending" && "bg-amber-100 text-amber-700",
                    r.status === "cancelled" && "bg-red-100 text-red-700")}>{r.status}</span></td>
                  <td className="p-3 text-right">
                    <select value={r.status} onChange={(e) => setStatus(r.id, e.target.value)} className="rounded border text-xs px-1 py-0.5">
                      <option value="pending">pending</option><option value="confirmed">confirmed</option><option value="cancelled">cancelled</option>
                    </select>
                  </td>
                </tr>
              );
            })}
            {filtered.length === 0 && <tr><td className="p-6 text-center text-muted-foreground" colSpan={8}>No appointments.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function CategoriesAdmin() {
  const [rows, setRows] = useState<{ id: string; name: string; sort_order: number }[]>([]);
  const [name, setName] = useState(""); const [sort, setSort] = useState(0);
  async function load() { const { data } = await supabase.from("categories").select("*").order("sort_order"); setRows(data ?? []); }
  useEffect(() => { load(); }, []);
  return (
    <div className="grid md:grid-cols-[1fr_320px] gap-6">
      <div className="overflow-auto rounded-lg border bg-white">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-50 text-left"><tr><th className="p-3">Name</th><th className="p-3">Sort</th><th className="p-3"></th></tr></thead>
          <tbody>{rows.map((r) => (
            <tr key={r.id} className="border-t">
              <td className="p-3"><input defaultValue={r.name} onBlur={async (e) => { await supabase.from("categories").update({ name: e.target.value }).eq("id", r.id); load(); }} className="w-full border-b" /></td>
              <td className="p-3 w-24"><input type="number" defaultValue={r.sort_order} onBlur={async (e) => { await supabase.from("categories").update({ sort_order: +e.target.value }).eq("id", r.id); load(); }} className="w-20 border-b" /></td>
              <td className="p-3 text-right"><button onClick={async () => { await supabase.from("categories").delete().eq("id", r.id); load(); }} className="text-xs text-red-600">Delete</button></td>
            </tr>))}</tbody>
        </table>
      </div>
      <div className="rounded-lg border bg-white p-4 space-y-3 h-fit">
        <h3 className="font-medium">Add category</h3>
        <Input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
        <Input type="number" placeholder="Sort" value={sort} onChange={(e) => setSort(+e.target.value)} />
        <button onClick={async () => { if (!name) return; await supabase.from("categories").insert({ name, sort_order: sort }); setName(""); load(); }} className="rounded bg-[#1f6feb] text-white px-3 py-1.5 text-sm">Add</button>
      </div>
    </div>
  );
}

type ServiceRow = {
  id: string;
  category_id: string;
  name: string;
  price: number | null;
  currency: string;
  slug: string | null;
  seo_title: string | null;
  content: string | null;
};

type LangCode = "en" | "ar" | "es" | "fr";
const LANGS: { code: LangCode; label: string }[] = [
  { code: "en", label: "EN (English)" },
  { code: "ar", label: "AR (Arabic)" },
  { code: "es", label: "ES (Spanish)" },
  { code: "fr", label: "FR (French)" },
];

type ServiceContentSections = {
  menuName?: string;
  seoTitle?: string;
  heroImage?: string;
  aboutImage?: string;
  beforeImage?: string;
  afterImage?: string;
  intro: string;
  about: string;
  treatments: string;
  processSteps?: string;
  whiteningInfo?: string;
  comparisonTable?: string;
  hollywoodSmile?: string;
  smileMakeover?: string;
  costFactors?: string;
  whoIsFor?: string;
  whyChoose?: string;
  maintenanceTips?: string;
  faqs: string;
  seoContent: string;
};

type MultiLangServiceContent = Record<LangCode, ServiceContentSections>;

const emptySections = (): ServiceContentSections => ({
  menuName: "",
  seoTitle: "",
  heroImage: "",
  aboutImage: "",
  beforeImage: "",
  afterImage: "",
  intro: "",
  about: "",
  treatments: "",
  processSteps: "",
  whiteningInfo: "",
  comparisonTable: "",
  hollywoodSmile: "",
  smileMakeover: "",
  costFactors: "",
  whoIsFor: "",
  whyChoose: "",
  maintenanceTips: "",
  faqs: "",
  seoContent: "",
});

function parseServiceContent(raw: string | null, fallbackSeoTitle = ""): MultiLangServiceContent {
  const base: MultiLangServiceContent = {
    en: { ...emptySections(), seoTitle: fallbackSeoTitle },
    ar: emptySections(),
    es: emptySections(),
    fr: emptySections(),
  };
  if (!raw) return base;
  try {
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object") {
      if (parsed.locales && typeof parsed.locales === "object") {
        for (const l of ["en", "ar", "es", "fr"] as LangCode[]) {
          const src = parsed.locales[l];
          if (src && typeof src === "object") {
            base[l] = {
              menuName: String(src.menuName ?? ""),
              seoTitle: String(src.seoTitle ?? (l === "en" ? fallbackSeoTitle : "")),
              heroImage: String(src.heroImage ?? ""),
              aboutImage: String(src.aboutImage ?? ""),
              beforeImage: String(src.beforeImage ?? ""),
              afterImage: String(src.afterImage ?? ""),
              intro: String(src.intro ?? ""),
              about: String(src.about ?? ""),
              treatments: String(src.treatments ?? ""),
              processSteps: String(src.processSteps ?? ""),
              whiteningInfo: String(src.whiteningInfo ?? ""),
              comparisonTable: String(src.comparisonTable ?? ""),
              hollywoodSmile: String(src.hollywoodSmile ?? ""),
              smileMakeover: String(src.smileMakeover ?? ""),
              costFactors: String(src.costFactors ?? ""),
              whoIsFor: String(src.whoIsFor ?? ""),
              whyChoose: String(src.whyChoose ?? ""),
              maintenanceTips: String(src.maintenanceTips ?? ""),
              faqs: String(src.faqs ?? ""),
              seoContent: String(src.seoContent ?? ""),
            };
          }
        }
        return base;
      }
      if ("about" in parsed || "intro" in parsed || "seoContent" in parsed) {
        base.en = {
          seoTitle: fallbackSeoTitle,
          intro: String(parsed.intro ?? ""),
          about: String(parsed.about ?? ""),
          treatments: String(parsed.treatments ?? ""),
          faqs: String(parsed.faqs ?? ""),
          seoContent: String(parsed.seoContent ?? ""),
        };
        return base;
      }
    }
  } catch {
    // Plain text fallback
  }
  base.en.about = raw;
  return base;
}

function ServicesAdmin() {
  const [rows, setRows] = useState<ServiceRow[]>([]);
  const [cats, setCats] = useState<{ id: string; name: string }[]>([]);
  const [f, setF] = useState({ category_id: "", name: "", slug: "", seo_title: "", content: "", price: "" });
  const [editing, setEditing] = useState<ServiceRow | null>(null);
  const [activeLang, setActiveLang] = useState<LangCode>("en");
  const [langSections, setLangSections] = useState<MultiLangServiceContent>(() => parseServiceContent(null));
  const [faqDraft, setFaqDraft] = useState({ q: "", a: "" });
  const [seoMeta, setSeoMeta] = useState({ metaTitle: "", metaDescription: "", ogHtml: "", xCardHtml: "", schemaJson: "" });

  const sections = langSections[activeLang];
  const setSections = (next: ServiceContentSections) =>
    setLangSections((prev) => ({ ...prev, [activeLang]: next }));

  async function load() {
    const { data } = await supabase.from("services").select("*").order("name");
    setRows((data ?? []) as ServiceRow[]);
  }
  useEffect(() => { load(); supabase.from("categories").select("id,name").then(({ data }) => setCats(data ?? [])); }, []);
  useEffect(() => {
    if (!editing) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [editing]);

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-[1fr_340px] gap-6">
        <div className="overflow-auto rounded-lg border bg-white">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-50 text-left">
              <tr>
                <th className="p-3">Category</th>
                <th className="p-3">Name</th>
                <th className="p-3">Slug</th>
                <th className="p-3">Price (KD)</th>
                <th className="p-3"></th>
              </tr>
            </thead>
            <tbody>{rows.map((r) => (
              <tr key={r.id} className="border-t">
                <td className="p-3">
                  <select defaultValue={r.category_id} onChange={async (e) => { await supabase.from("services").update({ category_id: e.target.value }).eq("id", r.id); load(); }} className="border-b">
                    {cats.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </td>
                <td className="p-3"><input defaultValue={r.name} onBlur={async (e) => { await supabase.from("services").update({ name: e.target.value }).eq("id", r.id); load(); }} className="w-full border-b" /></td>
                <td className="p-3"><input defaultValue={r.slug ?? ""} placeholder="e.g. cosmetic-dentistry-in-kuwait" onBlur={async (e) => { await supabase.from("services").update({ slug: e.target.value || null }).eq("id", r.id); load(); }} className="w-full border-b text-xs text-slate-600" /></td>
                <td className="p-3"><input type="number" step="0.01" defaultValue={r.price ?? ""} onBlur={async (e) => { const v = e.target.value === "" ? null : +e.target.value; await supabase.from("services").update({ price: v }).eq("id", r.id); load(); }} className="w-20 border-b" /></td>
                <td className="p-3 text-right space-x-2 whitespace-nowrap">
                  <button onClick={() => {
                    setEditing(r);
                    setActiveLang("en");
                    setLangSections(parseServiceContent(r.content, r.seo_title ?? ""));
                    let parsedSeo = { metaTitle: r.seo_title ?? "", metaDescription: "", ogHtml: "", xCardHtml: "", schemaJson: "" };
                    try {
                      const raw = r.content ? JSON.parse(r.content) : null;
                      if (raw?.seo && typeof raw.seo === "object") {
                        parsedSeo = {
                          metaTitle: String(raw.seo.metaTitle ?? r.seo_title ?? ""),
                          metaDescription: String(raw.seo.metaDescription ?? ""),
                          ogHtml: String(raw.seo.ogHtml ?? ""),
                          xCardHtml: String(raw.seo.xCardHtml ?? ""),
                          schemaJson: String(raw.seo.schemaJson ?? ""),
                        };
                      }
                    } catch { /* ignore */ }
                    setSeoMeta(parsedSeo);
                  }} className="text-xs text-[#1f6feb] hover:underline">Edit Content</button>
                  <button onClick={async () => { await supabase.from("services").delete().eq("id", r.id); load(); }} className="text-xs text-red-600 hover:underline">Delete</button>
                </td>
              </tr>))}</tbody>
          </table>
        </div>
        <div className="rounded-lg border bg-white p-4 space-y-3 h-fit">
          <h3 className="font-medium">Add service / subcategory</h3>
          <select value={f.category_id} onChange={(e) => setF({ ...f, category_id: e.target.value })} className="w-full rounded border px-3 py-2 text-sm">
            <option value="">Category…</option>
            {cats.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <Input placeholder="Name (e.g. Cosmetic Dentistry)" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
          <Input placeholder="Slug (e.g. cosmetic-dentistry-in-kuwait)" value={f.slug} onChange={(e) => setF({ ...f, slug: e.target.value })} />
          <Input placeholder="SEO Title (e.g. Cosmetic Dentistry in Kuwait)" value={f.seo_title} onChange={(e) => setF({ ...f, seo_title: e.target.value })} />
          <textarea
            placeholder="Page Content..."
            rows={4}
            value={f.content}
            onChange={(e) => setF({ ...f, content: e.target.value })}
            className="w-full rounded border px-3 py-2 text-sm"
          />
          <Input placeholder="Price (blank = none)" value={f.price} onChange={(e) => setF({ ...f, price: e.target.value })} />
          <button onClick={async () => {
            if (!f.category_id || !f.name) return;
            await supabase.from("services").insert({
              category_id: f.category_id,
              name: f.name,
              slug: f.slug || null,
              seo_title: f.seo_title || null,
              content: f.content || null,
              price: f.price === "" ? null : +f.price,
            });
            setF({ category_id: "", name: "", slug: "", seo_title: "", content: "", price: "" });
            load();
          }} className="rounded bg-[#1f6feb] text-white px-3 py-1.5 text-sm">Add</button>
        </div>
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 overflow-hidden">
          <div className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-xl bg-white p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-lg">Edit Subcategory: {editing.name}</h3>
              <button onClick={() => setEditing(null)} className="text-sm text-slate-500 hover:text-slate-800">Close</button>
            </div>
            <div className="flex flex-wrap gap-2 border-b pb-3">
              {LANGS.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => { setActiveLang(l.code); setFaqDraft({ q: "", a: "" }); }}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                    activeLang === l.code
                      ? "bg-[#1f6feb] text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Menu Name ({activeLang.toUpperCase()})</label>
                <Input
                  value={activeLang === "en" ? editing.name : (sections.menuName ?? "")}
                  placeholder={activeLang === "en" ? "Cosmetic Dentistry" : `Menu name in ${activeLang.toUpperCase()}`}
                  onChange={(e) => {
                    if (activeLang === "en") {
                      setEditing({ ...editing, name: e.target.value });
                    }
                    setSections({ ...sections, menuName: e.target.value });
                  }}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Slug (URL)</label>
                <Input placeholder="cosmetic-dentistry-in-kuwait" value={editing.slug ?? ""} onChange={(e) => setEditing({ ...editing, slug: e.target.value })} />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">SEO Title ({activeLang.toUpperCase()})</label>
                <Input
                  placeholder="Cosmetic Dentistry in Kuwait"
                  value={activeLang === "en" ? (editing.seo_title ?? "") : (sections.seoTitle ?? "")}
                  onChange={(e) => {
                    if (activeLang === "en") {
                      setEditing({ ...editing, seo_title: e.target.value });
                    }
                    setSections({ ...sections, seoTitle: e.target.value });
                  }}
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Hero Background Image URL</label>
                  <Input
                    placeholder="https://... (paste image URL)"
                    value={sections.heroImage ?? ""}
                    onChange={(e) => setSections({ ...sections, heroImage: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">About Section Image URL</label>
                  <Input
                    placeholder="https://... (paste image URL)"
                    value={sections.aboutImage ?? ""}
                    onChange={(e) => setSections({ ...sections, aboutImage: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Hero Intro (Short 1-2 lines for top banner)</label>
                <textarea
                  rows={2}
                  placeholder="e.g. Transform your smile with advanced cosmetic dentistry in Salmiya, Kuwait."
                  value={sections.intro}
                  onChange={(e) => setSections({ ...sections, intro: e.target.value })}
                  className="w-full rounded border px-3 py-2 text-sm"
                />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-medium text-slate-600">About / Overview (Main content)</label>
                  <div className="flex gap-1">
                    <button type="button" onClick={() => setSections({ ...sections, about: `${sections.about} **bold text**`.trim() })} className="rounded border px-2 py-0.5 text-xs font-bold hover:bg-slate-100">B</button>
                    <button type="button" onClick={() => setSections({ ...sections, about: `${sections.about} *italic text*`.trim() })} className="rounded border px-2 py-0.5 text-xs italic hover:bg-slate-100">I</button>
                    <button type="button" onClick={() => setSections({ ...sections, about: `${sections.about}\n\n## Heading`.trim() })} className="rounded border px-2 py-0.5 text-xs font-semibold hover:bg-slate-100">H2</button>
                  </div>
                </div>
                <textarea
                  rows={4}
                  placeholder="Write detailed overview paragraphs... (Use **bold**, *italic*, ## Heading)"
                  value={sections.about}
                  onChange={(e) => setSections({ ...sections, about: e.target.value })}
                  className="w-full rounded border px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Key Treatments / Benefits (One per line)</label>
                <textarea
                  rows={4}
                  placeholder={"Teeth Whitening\nHollywood Smile\nEmax & Nano Veneers"}
                  value={sections.treatments}
                  onChange={(e) => setSections({ ...sections, treatments: e.target.value })}
                  className="w-full rounded border px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Who Is This Treatment For? (One point per line)</label>
                <textarea
                  rows={3}
                  placeholder={"Stained or discolored teeth\nChipped or uneven teeth\nGaps between front teeth"}
                  value={sections.whoIsFor ?? ""}
                  onChange={(e) => setSections({ ...sections, whoIsFor: e.target.value })}
                  className="w-full rounded border px-3 py-2 text-sm"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Before Image URL</label>
                  <Input
                    placeholder="https://... (before photo)"
                    value={sections.beforeImage ?? ""}
                    onChange={(e) => setSections({ ...sections, beforeImage: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">After Image URL</label>
                  <Input
                    placeholder="https://... (after photo)"
                    value={sections.afterImage ?? ""}
                    onChange={(e) => setSections({ ...sections, afterImage: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Treatment Process Steps (Format: Step Title | Description — one per line)</label>
                <textarea
                  rows={3}
                  placeholder={"Book | Choose a time online or call +965 9948 1111.\nConsult | We examine your teeth and explain options and costs."}
                  value={sections.processSteps ?? ""}
                  onChange={(e) => setSections({ ...sections, processSteps: e.target.value })}
                  className="w-full rounded border px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Procedure / Treatment Details</label>
                <textarea
                  rows={3}
                  placeholder="Detailed overview of what to expect during the procedure..."
                  value={sections.whiteningInfo ?? ""}
                  onChange={(e) => setSections({ ...sections, whiteningInfo: e.target.value })}
                  className="w-full rounded border px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Comparison Table (Format: Feature | Option 1 | Option 2 — first line is header)</label>
                <textarea
                  rows={4}
                  placeholder={"Feature | Option A | Option B\nMaterial | Detail A | Detail B"}
                  value={sections.comparisonTable ?? ""}
                  onChange={(e) => setSections({ ...sections, comparisonTable: e.target.value })}
                  className="w-full rounded border px-3 py-2 text-sm"
                />
              </div>
              <div className="grid sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Key Planning Points (one per line)</label>
                  <textarea
                    rows={3}
                    value={sections.hollywoodSmile ?? ""}
                    onChange={(e) => setSections({ ...sections, hollywoodSmile: e.target.value })}
                    className="w-full rounded border px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Treatment / Makeover Steps (one per line)</label>
                  <textarea
                    rows={3}
                    value={sections.smileMakeover ?? ""}
                    onChange={(e) => setSections({ ...sections, smileMakeover: e.target.value })}
                    className="w-full rounded border px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">What Affects the Cost? (one per line)</label>
                  <textarea
                    rows={3}
                    value={sections.costFactors ?? ""}
                    onChange={(e) => setSections({ ...sections, costFactors: e.target.value })}
                    className="w-full rounded border px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Why Choose Cedar Clinic (one per line)</label>
                  <textarea
                    rows={3}
                    value={sections.whyChoose ?? ""}
                    onChange={(e) => setSections({ ...sections, whyChoose: e.target.value })}
                    className="w-full rounded border px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Aftercare / Maintenance Tips (one per line)</label>
                  <textarea
                    rows={3}
                    value={sections.maintenanceTips ?? ""}
                    onChange={(e) => setSections({ ...sections, maintenanceTips: e.target.value })}
                    className="w-full rounded border px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">FAQs</label>
                {sections.faqs.trim() && (
                  <div className="space-y-2 mb-2">
                    {sections.faqs
                      .split("\n")
                      .map((l) => l.trim())
                      .filter(Boolean)
                      .map((line, idx) => {
                        const [q, ...rest] = line.split("|");
                        return (
                          <div key={idx} className="flex items-start justify-between gap-2 rounded border bg-slate-50 p-2 text-xs">
                            <div>
                              <p className="font-medium text-slate-800">{q?.trim()}</p>
                              <p className="text-slate-600">{rest.join("|").trim()}</p>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                const lines = sections.faqs.split("\n").map((l) => l.trim()).filter(Boolean);
                                lines.splice(idx, 1);
                                setSections({ ...sections, faqs: lines.join("\n") });
                              }}
                              className="text-red-600 hover:underline shrink-0"
                            >
                              Remove
                            </button>
                          </div>
                        );
                      })}
                  </div>
                )}
                <div className="space-y-2 rounded border p-2.5 bg-slate-50/50">
                  <Input
                    placeholder="FAQ Question"
                    value={faqDraft.q}
                    onChange={(e) => setFaqDraft({ ...faqDraft, q: e.target.value })}
                  />
                  <textarea
                    rows={2}
                    placeholder="FAQ Answer"
                    value={faqDraft.a}
                    onChange={(e) => setFaqDraft({ ...faqDraft, a: e.target.value })}
                    className="w-full rounded border px-3 py-2 text-sm bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!faqDraft.q.trim() || !faqDraft.a.trim()) return;
                      const entry = `${faqDraft.q.trim()} | ${faqDraft.a.trim()}`;
                      const next = sections.faqs.trim() ? `${sections.faqs.trim()}\n${entry}` : entry;
                      setSections({ ...sections, faqs: next });
                      setFaqDraft({ q: "", a: "" });
                    }}
                    className="rounded bg-slate-800 text-white px-3 py-1 text-xs hover:bg-slate-700"
                  >
                    + Add FAQ
                  </button>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-medium text-slate-600">SEO Content (Bottom detailed SEO section)</label>
                  <div className="flex gap-1">
                    <button type="button" onClick={() => setSections({ ...sections, seoContent: `${sections.seoContent} **bold text**`.trim() })} className="rounded border px-2 py-0.5 text-xs font-bold hover:bg-slate-100">B</button>
                    <button type="button" onClick={() => setSections({ ...sections, seoContent: `${sections.seoContent} *italic text*`.trim() })} className="rounded border px-2 py-0.5 text-xs italic hover:bg-slate-100">I</button>
                    <button type="button" onClick={() => setSections({ ...sections, seoContent: `${sections.seoContent}\n\n## Heading`.trim() })} className="rounded border px-2 py-0.5 text-xs font-semibold hover:bg-slate-100">H2</button>
                  </div>
                </div>
                <textarea
                  rows={4}
                  placeholder="Write detailed SEO content for Google ranking... (Use **bold**, *italic*, ## Heading)"
                  value={sections.seoContent}
                  onChange={(e) => setSections({ ...sections, seoContent: e.target.value })}
                  className="w-full rounded border px-3 py-2 text-sm"
                />
              </div>

              <div className="border-t pt-4 mt-4 space-y-3">
                <h4 className="text-sm font-semibold text-slate-800">SEO &amp; Schema (Meta, OG/X HTML, JSON-LD)</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">Meta Title</label>
                    <input
                      type="text"
                      placeholder="e.g. Dental Implants in Salmiya | Cedar Clinic"
                      value={seoMeta.metaTitle}
                      onChange={(e) => setSeoMeta({ ...seoMeta, metaTitle: e.target.value })}
                      className="w-full rounded border px-3 py-1.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">Meta Description</label>
                    <input
                      type="text"
                      placeholder="Short summary for Google search results (150-160 chars)"
                      value={seoMeta.metaDescription}
                      onChange={(e) => setSeoMeta({ ...seoMeta, metaDescription: e.target.value })}
                      className="w-full rounded border px-3 py-1.5 text-sm"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">OG Tags (HTML)</label>
                    <textarea
                      rows={3}
                      placeholder={'<meta property="og:title" content="..." />\n<meta property="og:image" content="..." />'}
                      value={seoMeta.ogHtml}
                      onChange={(e) => setSeoMeta({ ...seoMeta, ogHtml: e.target.value })}
                      className="w-full rounded border px-3 py-2 text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">X (Twitter) Cards (HTML)</label>
                    <textarea
                      rows={3}
                      placeholder={'<meta name="twitter:card" content="summary_large_image" />\n<meta name="twitter:title" content="..." />'}
                      value={seoMeta.xCardHtml}
                      onChange={(e) => setSeoMeta({ ...seoMeta, xCardHtml: e.target.value })}
                      className="w-full rounded border px-3 py-2 text-xs font-mono"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Schema (JSON-LD)</label>
                  <textarea
                    rows={4}
                    placeholder={'{\n  "@context": "https://schema.org",\n  "@type": "MedicalProcedure",\n  "name": "..."\n}'}
                    value={seoMeta.schemaJson}
                    onChange={(e) => setSeoMeta({ ...seoMeta, schemaJson: e.target.value })}
                    className="w-full rounded border px-3 py-2 text-xs font-mono"
                  />
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button onClick={() => setEditing(null)} className="rounded border px-4 py-1.5 text-sm">Cancel</button>
              <button
                onClick={async () => {
                  const en = langSections.en;
                  const payload = {
                    intro: en.intro,
                    about: en.about,
                    treatments: en.treatments,
                    faqs: en.faqs,
                    seoContent: en.seoContent,
                    locales: langSections,
                    seo: seoMeta,
                  };
                  await supabase.from("services").update({
                    name: editing.name,
                    slug: editing.slug || null,
                    seo_title: seoMeta.metaTitle || editing.seo_title || null,
                    content: JSON.stringify(payload),
                  }).eq("id", editing.id);
                  setEditing(null);
                  load();
                }}
                className="rounded bg-[#1f6feb] text-white px-4 py-1.5 text-sm"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function DoctorsAdmin() {
  const [rows, setRows] = useState<{ id: string; name: string; category_id: string | null }[]>([]);
  const [cats, setCats] = useState<{ id: string; name: string }[]>([]);
  const [f, setF] = useState({ name: "", category_id: "" });
  async function load() { const { data } = await supabase.from("doctors").select("id,name,category_id").order("name"); setRows((data ?? []) as typeof rows); }
  useEffect(() => { load(); supabase.from("categories").select("id,name").then(({ data }) => setCats(data ?? [])); }, []);
  useEffect(() => {
    if (!editing) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [editing]);
  return (
    <div className="grid md:grid-cols-[1fr_320px] gap-6">
      <div className="overflow-auto rounded-lg border bg-white">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-50 text-left"><tr><th className="p-3">Name</th><th className="p-3">Category</th><th className="p-3"></th></tr></thead>
          <tbody>{rows.map((r) => (
            <tr key={r.id} className="border-t">
              <td className="p-3"><input defaultValue={r.name} onBlur={async (e) => { await supabase.from("doctors").update({ name: e.target.value }).eq("id", r.id); load(); }} className="w-full border-b" /></td>
              <td className="p-3">
                <select defaultValue={r.category_id ?? ""} onChange={async (e) => { await supabase.from("doctors").update({ category_id: e.target.value || null }).eq("id", r.id); load(); }} className="border-b">
                  <option value="">—</option>
                  {cats.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </td>
              <td className="p-3 text-right"><button onClick={async () => { await supabase.from("doctors").delete().eq("id", r.id); load(); }} className="text-xs text-red-600">Delete</button></td>
            </tr>))}</tbody>
        </table>
      </div>
      <div className="rounded-lg border bg-white p-4 space-y-3 h-fit">
        <h3 className="font-medium">Add doctor</h3>
        <Input placeholder="Name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
        <select value={f.category_id} onChange={(e) => setF({ ...f, category_id: e.target.value })} className="w-full rounded border px-3 py-2 text-sm">
          <option value="">Category…</option>
          {cats.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <button onClick={async () => {
          if (!f.name) return;
          await supabase.from("doctors").insert({ name: f.name, category_id: f.category_id || null, working_hours: {
            sat: ["09:00","10:00","11:00","12:00","14:00","15:00","16:00","17:00","18:00","19:00","20:00"],
            sun: ["09:00","10:00","11:00","12:00","14:00","15:00","16:00","17:00","18:00","19:00","20:00"],
            mon: ["09:00","10:00","11:00","12:00","14:00","15:00","16:00","17:00","18:00","19:00","20:00"],
            tue: ["09:00","10:00","11:00","12:00","14:00","15:00","16:00","17:00","18:00","19:00","20:00"],
            wed: ["09:00","10:00","11:00","12:00","14:00","15:00","16:00","17:00","18:00","19:00","20:00"],
            thu: ["09:00","10:00","11:00","12:00","14:00","15:00","16:00","17:00","18:00","19:00","20:00"],
            fri: [],
          } });
          setF({ name: "", category_id: "" }); load();
        }} className="rounded bg-[#1f6feb] text-white px-3 py-1.5 text-sm">Add</button>
      </div>
    </div>
  );
}
