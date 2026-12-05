// Sends contact form messages to the clinic inbox
import nodemailer from "npm:nodemailer@6.9.16";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const FALLBACK_TO = "cedar_clinic@hotmail.com";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const body = await req.json();
    const name = String(body?.name ?? "").trim().slice(0, 100);
    const email = String(body?.email ?? "").trim().slice(0, 255);
    const phone = String(body?.phone ?? "").trim().slice(0, 50);
    const service = String(body?.service ?? "").trim().slice(0, 100);
    const message = String(body?.message ?? "").trim().slice(0, 2000);

    if (!name || !email || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return new Response(JSON.stringify({ ok: false, error: "Invalid input" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const gmailUser = Deno.env.get("GMAIL_USER");
    const gmailPass = Deno.env.get("GMAIL_APP_PASSWORD");
    const notifyTo = Deno.env.get("CLINIC_NOTIFY_EMAIL") || FALLBACK_TO;

    if (!gmailUser || !gmailPass) {
      console.error("Contact email skipped: missing GMAIL_USER or GMAIL_APP_PASSWORD");
      return new Response(JSON.stringify({ ok: false, error: "Email not configured" }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user: gmailUser, pass: gmailPass },
    });

    const rows = [
      ["Name", name],
      ["Email", email],
      ["Phone", phone || "—"],
      ["Service", service || "—"],
      ["Message", message],
    ]
      .map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;font-weight:bold;vertical-align:top;">${escapeHtml(k)}</td><td style="padding:6px 0;white-space:pre-wrap;">${escapeHtml(v)}</td></tr>`)
      .join("");

    await transporter.sendMail({
      from: `"Cedar Clinic Website" <${gmailUser}>`,
      to: notifyTo,
      replyTo: email,
      subject: `New Contact Message - ${name}`,
      text: `Cedar Clinic Contact Message\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone || "—"}\nService: ${service || "—"}\n\nMessage:\n${message}`,
      html: `<div style="font-family:Arial,Helvetica,sans-serif;color:#1a1a1a;">
          <h2 style="margin:0 0 16px;">Cedar Clinic Contact Message</h2>
          <table style="border-collapse:collapse;font-size:14px;">${rows}</table>
        </div>`,
    });

    return new Response(JSON.stringify({ ok: true }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error(e);
    return new Response(JSON.stringify({ ok: false, error: String(e) }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});

function escapeHtml(s: string) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}
