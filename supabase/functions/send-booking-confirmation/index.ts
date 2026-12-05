// Sends booking confirmation to patient + notification to clinic
import nodemailer from "npm:nodemailer@6.9.16";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const body = await req.json();
    const {
      category_name, service_name, service_price, currency,
      doctor_name, date, time, patient_name, phone, email, notes,
    } = body;

    const gmailUser = Deno.env.get("GMAIL_USER");
    const gmailPass = Deno.env.get("GMAIL_APP_PASSWORD");
    const notifyTo = Deno.env.get("CLINIC_NOTIFY_EMAIL");

    if (!gmailUser || !gmailPass || !notifyTo) {
      console.error("Gmail SMTP skipped: missing GMAIL_USER, GMAIL_APP_PASSWORD or CLINIC_NOTIFY_EMAIL");
    } else {
      const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 465,
        secure: true,
        auth: { user: gmailUser, pass: gmailPass },
      });

      // --- Clinic notification (never blocks the booking) ---
      try {
        const rows = [
          ["Patient full name", patient_name],
          ["Phone number", phone],
          ["Email", email],
          ["Service", service_name],
          ["Category", category_name],
          ["Doctor", doctor_name],
          ["Requested date", date],
          ["Requested time", time],
          ["Notes", notes && String(notes).trim() ? notes : "—"],
        ]
          .map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;font-weight:bold;">${escapeHtml(String(k))}</td><td style="padding:6px 0;">${escapeHtml(String(v ?? "—"))}</td></tr>`)
          .join("");

        const text = [
          "Cedar Clinic Booking",
          "",
          `Patient full name: ${patient_name ?? "—"}`,
          `Phone number: ${phone ?? "—"}`,
          `Email: ${email ?? "—"}`,
          `Service: ${service_name ?? "—"}`,
          `Category: ${category_name ?? "—"}`,
          `Doctor: ${doctor_name ?? "—"}`,
          `Requested date: ${date ?? "—"}`,
          `Requested time: ${time ?? "—"}`,
          `Notes: ${notes && String(notes).trim() ? notes : "—"}`,
        ].join("\n");

        await transporter.sendMail({
          from: `"Cedar Clinic Booking" <${gmailUser}>`,
          to: notifyTo,
          replyTo: notifyTo,
          subject: `New Booking - ${patient_name} - ${date} ${time}`,
          text,
          html: `
            <div style="font-family:Arial,Helvetica,sans-serif;color:#1a1a1a;">
              <h2 style="margin:0 0 16px;">Cedar Clinic Booking</h2>
              <table style="border-collapse:collapse;font-size:14px;">${rows}</table>
            </div>
          `,
        });
      } catch (mailErr) {
        console.error("Clinic notification email failed:", mailErr);
      }

      // --- Patient confirmation (never blocks the booking) ---
      try {
        const patientText = [
          "Cedar Clinic: Appointment Confirmation",
          "",
          `Hi ${patient_name ?? "there"}, your appointment is booked.`,
          "",
          `Category: ${category_name ?? "—"}`,
          `Service: ${service_name ?? "—"}`,
          `Date: ${date ?? "—"}`,
          `Time: ${time ?? "—"}`,
          "",
          "Location: The View Tower, 10th floor, Salmiya, Kuwait.",
          "Phone: +965 9948 1111",
        ].join("\n");

        const patientHtml = `
          <div style="font-family:Arial,Helvetica,sans-serif;color:#1a1a1a;">
            <h2>Cedar Clinic: Appointment Confirmation</h2>
            <p>Hi ${escapeHtml(patient_name)}, your appointment is booked.</p>
            <ul>
              <li><b>Category:</b> ${escapeHtml(category_name)}</li>
              <li><b>Service:</b> ${escapeHtml(service_name)}</li>
              <li><b>Date:</b> ${escapeHtml(date)}</li>
              <li><b>Time:</b> ${escapeHtml(time)}</li>
            </ul>
            <p>Location: The View Tower, 10th floor, Salmiya, Kuwait.<br/>Phone: +965 9948 1111</p>
          </div>
        `;

        await transporter.sendMail({
          from: `"Cedar Clinic" <${gmailUser}>`,
          to: email,
          replyTo: notifyTo,
          subject: "Your Cedar Clinic appointment is confirmed",
          text: patientText,
          html: patientHtml,
        });
      } catch (mailErr) {
        console.error("Patient confirmation email failed:", mailErr);
      }
    }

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
