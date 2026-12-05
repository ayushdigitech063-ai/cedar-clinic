import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { z } from "zod";

const InputSchema = z.object({
  doctorId: z.string().uuid(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});

export const getBookedTimes = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => InputSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: rows, error } = await supabaseAdmin
      .from("appointments")
      .select("time")
      .eq("doctor_id", data.doctorId)
      .eq("date", data.date)
      .neq("status", "cancelled");
    if (error) throw new Error(error.message);
    return (rows ?? []).map((r) => ({ slot_time: r.time as string }));
  });

const CreateAppointmentSchema = z.object({
  category_id: z.string().uuid(),
  service_id: z.string().uuid(),
  doctor_id: z.string().uuid(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  time: z.string().trim().min(1).max(20),
  patient_name: z.string().trim().min(1).max(200),
  phone: z.string().trim().min(3).max(50),
  email: z.string().trim().email().max(320),
});

function getClientIp(req: Request): string {
  const h = req.headers;
  const fwd = h.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0]!.trim();
  return (
    h.get("cf-connecting-ip") ||
    h.get("x-real-ip") ||
    "unknown"
  );
}

// Max 5 booking attempts per IP per hour
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;

export const createAppointment = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => CreateAppointmentSchema.parse(data))
  .handler(async ({ data }) => {
    const req = getRequest();
    const ip = getClientIp(req);

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    // Rate limit check
    const since = new Date(Date.now() - RATE_LIMIT_WINDOW_MS).toISOString();
    const { count } = await supabaseAdmin
      .from("booking_rate_limits")
      .select("id", { count: "exact", head: true })
      .eq("ip", ip)
      .gte("created_at", since);
    if ((count ?? 0) >= RATE_LIMIT_MAX) {
      throw new Error("Too many booking attempts. Please try again later.");
    }

    // Validate the slot isn't in the past (clinic time, Kuwait UTC+3)
    const kw = new Date(Date.now() + 3 * 3600 * 1000).toISOString();
    const kwDate = kw.slice(0, 10);
    const kwTime = kw.slice(11, 16);
    if (data.date < kwDate || (data.date === kwDate && data.time.slice(0, 5) <= kwTime)) {
      throw new Error("Cannot book a time in the past.");
    }

    // Record rate limit attempt before the insert (even failed attempts count)
    await supabaseAdmin.from("booking_rate_limits").insert({ ip });

    const { error } = await supabaseAdmin
      .from("appointments")
      .insert({ ...data, status: "pending" });

    if (error) {
      if (error.message.toLowerCase().includes("duplicate")) {
        throw new Error("DUPLICATE_SLOT");
      }
      throw new Error("Could not create appointment. Please try again.");
    }

    return { ok: true as const };
  });
