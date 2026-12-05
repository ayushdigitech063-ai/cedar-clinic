import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Check } from "lucide-react";
import { useTranslation } from "react-i18next";
import { supabase } from "@/integrations/supabase/client";
import { getBookedTimes, createAppointment } from "@/lib/booking.functions";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { CountryCodeSelect } from "@/components/site/CountryCodeSelect";
import type { CountryCode } from "libphonenumber-js/min";
import { getCountryCallingCode } from "libphonenumber-js/min";
import { CARDIOLOGY_SERVICES } from "@/lib/cardiology-services";

export const Route = createFileRoute("/book")({
  head: () => ({
    meta: [
      { title: "Book an Appointment — Cedar Clinic" },
      { name: "description", content: "Book dental, dermatology, internal medicine, gynecology, and cardiology care at Cedar Clinic, Salmiya." },
      { property: "og:title", content: "Book an Appointment — Cedar Clinic" },
      { property: "og:description", content: "Choose your specialty and service for an appointment at Cedar Clinic in Salmiya, Kuwait." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BookPage,
});

type Category = { id: string; name: string; sort_order: number };
type Service = { id: string; category_id: string; name: string; price: number | null; currency: string; sort_order: number };
type Doctor = { id: string; name: string; category_id: string | null; working_hours: Record<string, string[]> };

const DAY_KEYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"] as const;

function serviceLabel(service: Service, t: (key: string) => string) {
  const item = CARDIOLOGY_SERVICES.find((item) => item.name === service.name);
  return item ? t(`cardiology.items.${item.key}.t`) : service.name;
}

function BookPage() {
  const { t } = useTranslation();
  const [step, setStep] = useState(1);
  const [categories, setCategories] = useState<Category[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [date, setDate] = useState<Date | undefined>();
  const [time, setTime] = useState<string | null>(null);
  const [bookedSlots, setBookedSlots] = useState<string[]>([]);
  const [patient, setPatient] = useState({ name: "", phone: "", email: "" });
  const [country, setCountry] = useState<CountryCode>("CY");
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const [{ data: cats }, { data: svcs }, { data: docs }] = await Promise.all([
        supabase.from("categories").select("*").order("sort_order"),
        supabase.from("services").select("*").order("sort_order"),
        supabase.from("doctors").select("*").order("name"),
      ]);
      setCategories((cats ?? []) as Category[]);
      setServices((svcs ?? []) as Service[]);
      setDoctors(((docs ?? []) as unknown) as Doctor[]);
    })();
  }, []);

  useEffect(() => {
    if (!selectedDoctor || !date) { setBookedSlots([]); return; }
    const d = formatDate(date);
    getBookedTimes({ data: { doctorId: selectedDoctor.id, date: d } })
      .then((rows) => setBookedSlots(rows.map((r) => r.slot_time)))
      .catch(() => setBookedSlots([]));
  }, [selectedDoctor, date]);

  useEffect(() => {
    if (!selectedCategory) { setSelectedDoctor(null); return; }
    const match = doctors.find((d) => d.category_id === selectedCategory.id) ?? null;
    setSelectedDoctor(match);
  }, [selectedCategory, doctors]);

  const availableSlots = useMemo(() => {
    if (!selectedDoctor || !date) return [];
    const key = DAY_KEYS[date.getDay()];
    const all = selectedDoctor.working_hours?.[key] ?? [];
    // Hide slots that have already passed today (clinic time, Kuwait UTC+3)
    const kw = new Date(Date.now() + 3 * 3600 * 1000);
    const kwDate = kw.toISOString().slice(0, 10);
    const sel = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
    if (sel !== kwDate) return all;
    const nowHm = kw.toISOString().slice(11, 16);
    return all.filter((s) => s > nowHm);
  }, [selectedDoctor, date]);

  const canContinueStep1 = !!selectedService && !!selectedDoctor;
  const canContinueStep2 = !!date && !!time;
  const canConfirm = patient.name.trim() && patient.phone.trim() && /\S+@\S+\.\S+/.test(patient.email);

  async function submit() {
    if (!selectedCategory || !selectedService || !selectedDoctor || !date || !time) return;
    setSubmitting(true);
    setError(null);
    const payload = {
      category_id: selectedCategory.id,
      service_id: selectedService.id,
      doctor_id: selectedDoctor.id,
      date: formatDate(date),
      time,
      patient_name: patient.name.trim(),
      phone: `+${getCountryCallingCode(country)}${patient.phone.replace(/\D/g, "")}`,
      email: patient.email.trim(),
    };
    try {
      await createAppointment({ data: payload });
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Could not create appointment.";
      setError(msg === "DUPLICATE_SLOT" ? t("book.duplicateError") : msg);
      setSubmitting(false);
      return;
    }
    try {
      await supabase.functions.invoke("send-booking-confirmation", {
        body: {
          ...payload,
          category_name: selectedCategory.name,
          service_name: selectedService.name,
          service_price: selectedService.price,
          currency: selectedService.currency,
          doctor_name: selectedDoctor.name,
        },
      });
    } catch { /* email failure shouldn't block confirmation */ }
    setConfirmed(true);
    setSubmitting(false);
  }

  if (confirmed) {
    return (
      <div className="min-h-[80vh] bg-slate-50 py-10">
        <div className="container-x max-w-2xl">
          <div className="rounded-2xl bg-white p-10 shadow-sm text-center">
            <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-primary/15">
              <Check className="h-7 w-7 text-primary" />
            </div>
            <h1 className="font-display text-3xl">{t("book.confirmedTitle")}</h1>
            <p className="mt-2 text-muted-foreground">{t("book.confirmedBody", { email: patient.email })}</p>
            <div className="mt-6 text-left rounded-xl bg-slate-50 p-5 text-sm space-y-1.5">
              <Row k={t("book.summary.service")} v={selectedService ? serviceLabel(selectedService, t) : ""} />
              {selectedService?.price != null && <Row k={t("book.summary.price")} v={`${selectedService.currency}${selectedService.price.toFixed(2)}`} />}
              <Row k={t("book.summary.date")} v={date ? date.toDateString() : ""} />
              <Row k={t("book.summary.time")} v={time ?? ""} />
              <Row k={t("book.summary.name")} v={patient.name} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] bg-slate-50 py-8">
      <div className="container-x">
        <div className="mx-auto max-w-5xl rounded-2xl shadow-sm bg-white grid md:grid-cols-[280px_1fr]">
          <aside className="bg-[#0f1e3a] text-white p-8">
            <h2 className="font-display text-2xl mb-8">{t("book.sidebarTitle")}</h2>
            <ol className="space-y-6">
              <SidebarStep n={1} label={t("book.step1Label")} active={step === 1} done={step > 1} />
              <SidebarStep n={2} label={t("book.step2Label")} active={step === 2} done={step > 2} />
              <SidebarStep n={3} label={t("book.step3Label")} active={step === 3} done={false} />
            </ol>
          </aside>

          <section className="p-8 md:p-10">
            {step === 1 && (
              <Step1
                categories={categories}
                services={services}
                selectedCategory={selectedCategory}
                setSelectedCategory={(c) => { setSelectedCategory(c); setSelectedService(null); }}
                selectedService={selectedService}
                setSelectedService={(s) => {
                  setSelectedService(s);
                  const cat = categories.find((c) => c.id === s.category_id) ?? null;
                  if (cat && cat.id !== selectedCategory?.id) setSelectedCategory(cat);
                }}
              />
            )}
            {step === 2 && (
              <>
              <p className="mb-4 text-sm font-medium">
                {selectedDoctor?.name === "Dr. Dalia Atef Kamel" ? t("doctors.names.dalia") : selectedDoctor?.name}
              </p>
              <Step2
                date={date}
                setDate={(d) => { setDate(d); setTime(null); }}
                time={time}
                setTime={setTime}
                slots={availableSlots}
                bookedSlots={bookedSlots}
              />
              </>
            )}
            {step === 3 && (
              <Step3 patient={patient} setPatient={setPatient} country={country} setCountry={setCountry} error={error} submitting={submitting} />
            )}

            <div className="mt-10 flex items-center justify-between">
              {step > 1 ? (
                <button
                  onClick={() => setStep(step - 1)}
                  className="rounded-md border border-slate-300 px-5 py-2 text-sm font-medium hover:bg-slate-50"
                >
                  {t("book.back")}
                </button>
              ) : <span />}
              {step < 3 ? (
                <button
                  onClick={() => setStep(step + 1)}
                  disabled={(step === 1 && !canContinueStep1) || (step === 2 && !canContinueStep2)}
                  className="rounded-md bg-[#1f6feb] px-6 py-2 text-sm font-medium text-white disabled:opacity-40 hover:bg-[#1859c0]"
                >
                  {t("book.continue")}
                </button>
              ) : (
                <button
                  onClick={submit}
                  disabled={!canConfirm || submitting}
                  className="rounded-md bg-[#1f6feb] px-6 py-2 text-sm font-medium text-white disabled:opacity-40 hover:bg-[#1859c0]"
                >
                  {submitting ? t("book.booking") : t("book.confirm")}
                </button>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-3">
      <span className="text-muted-foreground">{k}</span>
      <span className="font-medium text-right">{v === "KD5.00" ? "\n" : v}</span>
    </div>
  );
}

function SidebarStep({ n, label, active, done }: { n: number; label: string; active: boolean; done: boolean }) {
  return (
    <li className="flex items-center gap-3">
      <div
        className={cn(
          "grid h-9 w-9 place-items-center rounded-full border-2 text-sm font-semibold",
          active ? "border-white bg-white text-[#0f1e3a]" :
          done ? "border-primary bg-primary text-primary-foreground" :
          "border-white/30 text-white/60",
        )}
      >
        {done ? <Check className="h-4 w-4" /> : n}
      </div>
      <span className={cn("text-sm", active ? "text-white font-medium" : "text-white/60")}>{label}</span>
    </li>
  );
}

function Step1(props: {
  categories: Category[];
  services: Service[];
  selectedCategory: Category | null;
  setSelectedCategory: (c: Category) => void;
  selectedService: Service | null;
  setSelectedService: (s: Service) => void;
}) {
  const { t } = useTranslation();
  const { categories, services, selectedCategory, setSelectedCategory, selectedService, setSelectedService } = props;
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!selectedCategory && categories.length) setSelectedCategory(categories[0]);
  }, [categories, selectedCategory, setSelectedCategory]);

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  const servicesForCat = selectedCategory ? services.filter((s) => s.category_id === selectedCategory.id) : [];
  const countByCat = (catId: string) => services.filter((s) => s.category_id === catId).length;

  return (
    <div>
      <h1 className="font-display text-3xl mb-1">{t("book.step1Title")}</h1>
      <p className="text-sm text-muted-foreground mb-8">{t("book.step1Subtitle")}</p>

      <div ref={wrapRef} className="relative">
        <label className="block text-sm font-medium mb-1.5">
          {t("book.serviceLabel")} <span className="text-red-500">*</span>
        </label>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="flex w-full items-center justify-between rounded-md border border-slate-300 bg-white px-3 py-2.5 text-left text-sm hover:border-slate-400"
        >
          <span className={selectedService ? "text-foreground" : "text-muted-foreground"}>
            {selectedService ? serviceLabel(selectedService, t) : t("book.selectService")}
          </span>
          <ChevronDown className={cn("h-4 w-4 text-muted-foreground transition-transform", open && "rotate-180")} />
        </button>

        {open && (
          <div className="absolute z-20 mt-1 grid w-full grid-cols-[42%_58%] overflow-hidden rounded-md border border-slate-200 bg-white shadow-lg">
            <div className="border-r border-slate-200 bg-slate-50">
              <div className="px-3 py-2 text-[11px] uppercase tracking-wider text-muted-foreground border-b border-slate-200">{t("book.categoryHeader")}</div>
              <div className="max-h-80 overflow-auto">
                {categories.map((c) => {
                  const active = selectedCategory?.id === c.id;
                  return (
                    <button
                      key={c.id}
                      onClick={() => setSelectedCategory(c)}
                      className={cn(
                        "flex w-full items-center justify-between px-3 py-2.5 text-left text-sm",
                        active ? "bg-[#1f6feb] text-white" : "hover:bg-slate-100",
                      )}
                    >
                      <span className="min-w-0 whitespace-normal text-start pe-2">{c.name === "Cardiology" ? t("nav.cardiology") : c.name}</span>
                      <span className={cn("text-xs", active ? "text-white/80" : "text-muted-foreground")}>({countByCat(c.id)})</span>
                    </button>
                  );
                })}
              </div>
            </div>
            <div>
              <div className="px-3 py-2 text-[11px] uppercase tracking-wider text-muted-foreground border-b border-slate-200">{t("book.serviceHeader")}</div>
              <div className="max-h-80 overflow-auto">
                {servicesForCat.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => { setSelectedService(s); setOpen(false); }}
                    className="flex w-full items-center justify-between px-3 py-2.5 text-left text-sm hover:bg-slate-50"
                  >
                    <span className="min-w-0 whitespace-normal text-start pe-3">{serviceLabel(s, t)}</span>
                    {s.price != null && (
                      <span className="text-[#1f6feb] text-sm whitespace-nowrap">
                        {`${s.currency}${Number(s.price).toFixed(2)}` === "KD5.00" ? "\n" : `${s.currency}${Number(s.price).toFixed(2)}`}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Step2(props: {
  date: Date | undefined;
  setDate: (d: Date | undefined) => void;
  time: string | null;
  setTime: (t: string) => void;
  slots: string[];
  bookedSlots: string[];
}) {
  const { t } = useTranslation();
  const { date, setDate, time, setTime, slots, bookedSlots } = props;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  return (
    <div>
      <h1 className="font-display text-3xl mb-1">{t("book.step2Title")}</h1>
      <p className="text-sm text-muted-foreground mb-6">{t("book.step2Subtitle")}</p>
      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            disabled={(d) => d < today}
            className="rounded-md border pointer-events-auto"
          />
        </div>
        <div>
          <div className="text-sm font-medium mb-2">{t("book.availableTimes")}</div>
          {!date && <p className="text-sm text-muted-foreground">{t("book.selectDateFirst")}</p>}
          {date && slots.length === 0 && <p className="text-sm text-muted-foreground">{t("book.noHours")}</p>}
          <div className="grid grid-cols-3 gap-2">
            {slots.map((slotTime) => {
              const booked = bookedSlots.includes(slotTime);
              const active = time === slotTime;
              return (
                <button
                  key={slotTime}
                  disabled={booked}
                  onClick={() => setTime(slotTime)}
                  className={cn(
                    "rounded-md border px-2 py-2 text-sm",
                    booked && "opacity-40 line-through cursor-not-allowed",
                    !booked && active && "bg-[#1f6feb] text-white border-[#1f6feb]",
                    !booked && !active && "border-slate-300 hover:border-[#1f6feb]",
                  )}
                >
                  {slotTime}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function Step3({
  patient, setPatient, country, setCountry, error, submitting,
}: {
  patient: { name: string; phone: string; email: string };
  setPatient: (p: { name: string; phone: string; email: string }) => void;
  country: CountryCode;
  setCountry: (c: CountryCode) => void;
  error: string | null;
  submitting: boolean;
}) {
  const { t } = useTranslation();
  return (
    <div>
      <h1 className="font-display text-3xl mb-1">{t("book.step3Title")}</h1>
      <p className="text-sm text-muted-foreground mb-6">{t("book.step3Subtitle")}</p>
      <div className="space-y-4 max-w-md">
        <div>
          <Label>{t("book.fullName")} <span className="text-red-500">*</span></Label>
          <Input value={patient.name} maxLength={100} onChange={(e) => setPatient({ ...patient, name: e.target.value })} />
        </div>
        <div>
          <Label>{t("book.phoneNumber")} <span className="text-red-500">*</span></Label>
          <div className="flex gap-2">
            <CountryCodeSelect value={country} onChange={setCountry} />
            <Input
              type="tel"
              value={patient.phone}
              maxLength={32}
              placeholder={t("book.phonePlaceholder")}
              onChange={(e) => setPatient({ ...patient, phone: e.target.value.replace(/[^\d\s-]/g, "") })}
              className="flex-1"
            />
          </div>
        </div>
        <div>
          <Label>{t("contact.email")} <span className="text-red-500">*</span></Label>
          <Input type="email" value={patient.email} maxLength={255} onChange={(e) => setPatient({ ...patient, email: e.target.value })} />
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        {submitting && <p className="text-sm text-muted-foreground">{t("book.submitting")}</p>}
      </div>
    </div>
  );
}

function formatDate(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
