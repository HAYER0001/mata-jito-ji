"use server";

import { Resend } from "resend";

// ─── Types ────────────────────────────────────────────────────────────────────

export type ContactFormState = {
  success: boolean;
  message: string;
  errors?: {
    name?: string;
    email?: string;
    phone?: string;
    message?: string;
  };
} | null;

// ─── Validation helpers ───────────────────────────────────────────────────────

function isValidEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

function isValidPhone(v: string) {
  // Accepts: +91XXXXXXXXXX, 91XXXXXXXXXX, XXXXXXXXXX (10 digits), with optional spaces/dashes
  return /^(\+?91[\s-]?)?[6-9]\d{9}$/.test(v.replace(/[\s()-]/g, ""));
}

// ─── Server Action ────────────────────────────────────────────────────────────

export async function sendEmail(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  // Server-side validation
  const errors: NonNullable<ContactFormState>["errors"] = {};

  if (!name || name.length < 2) errors.name = "Name must be at least 2 characters.";
  else if (name.length > 100) errors.name = "Name must be under 100 characters.";

  if (!email) errors.email = "Email address is required.";
  else if (!isValidEmail(email)) errors.email = "Please enter a valid email address.";

  if (phone && !isValidPhone(phone))
    errors.phone = "Please enter a valid 10-digit phone number.";

  if (!message || message.length < 10)
    errors.message = "Message must be at least 10 characters.";
  else if (message.length > 2000)
    errors.message = "Message must be under 2000 characters.";

  if (Object.keys(errors).length > 0) {
    return { success: false, message: "Please correct the errors below.", errors };
  }

  // API key guard — fail gracefully so the site doesn't hard-crash
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[sendEmail] RESEND_API_KEY is not configured.");
    return {
      success: false,
      message: "Email service is not configured. Please contact us directly at info@mjjgc.in.",
    };
  }

  const resend = new Resend(apiKey);
  const fromEmail = process.env.RESEND_FROM_EMAIL ?? "contact@mjjgc.in";

  try {
    const { error } = await resend.emails.send({
      from: `Mata Jeeto Ji Girls College <${fromEmail}>`,
      to: ["info@mjjgc.in"],
      replyTo: email,
      subject: `New Enquiry from ${name} — MJJGC Website`,
      html: buildEmailHtml({ name, email, phone, message }),
    });

    if (error) {
      console.error("[sendEmail] Resend error:", error);
      return { success: false, message: "Failed to send your message. Please try again." };
    }

    return {
      success: true,
      message: "Your message has been sent! We'll get back to you within 24 hours.",
    };
  } catch (err) {
    console.error("[sendEmail] Unexpected error:", err);
    return { success: false, message: "An unexpected error occurred. Please try again." };
  }
}

// ─── Email HTML template ──────────────────────────────────────────────────────

function buildEmailHtml({
  name,
  email,
  phone,
  message,
}: {
  name: string;
  email: string;
  phone: string;
  message: string;
}) {
  const ts = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "long",
    timeStyle: "short",
  });

  const row = (label: string, value: string) =>
    value
      ? `<tr>
          <td style="padding:8px 16px;color:#9ca3af;font-size:13px;white-space:nowrap;vertical-align:top">${label}</td>
          <td style="padding:8px 16px;color:#f3f4f6;font-size:14px">${value.replace(/\n/g, "<br/>")}</td>
        </tr>`
      : "";

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/></head>
<body style="margin:0;padding:0;background:#080b22;font-family:system-ui,-apple-system,sans-serif">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#080b22;padding:40px 20px">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%">

        <!-- Header -->
        <tr>
          <td style="background:linear-gradient(135deg,#1a1060,#12083a);border-radius:16px 16px 0 0;padding:32px 40px;border-bottom:2px solid #d4a017">
            <p style="margin:0 0 4px;font-size:11px;letter-spacing:0.2em;color:#d4a017;text-transform:uppercase">Established 2004</p>
            <h1 style="margin:0;font-size:22px;font-weight:700;color:#ffffff">Mata Jeeto Ji Girls College</h1>
            <p style="margin:4px 0 0;font-size:13px;color:rgba(255,255,255,0.5)">Suratgarh, Rajasthan · Affiliated with MGSU Bikaner</p>
          </td>
        </tr>

        <!-- Body -->
        <tr>
          <td style="background:#0f1240;padding:32px 40px">
            <p style="margin:0 0 8px;font-size:12px;letter-spacing:0.15em;color:#d4a017;text-transform:uppercase">New Contact Form Submission</p>
            <p style="margin:0 0 24px;font-size:24px;font-weight:700;color:#ffffff">Message from ${name}</p>

            <table width="100%" cellpadding="0" cellspacing="0" style="background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);border-radius:12px;overflow:hidden">
              ${row("Full Name", name)}
              ${row("Email", `<a href="mailto:${email}" style="color:#d4a017;text-decoration:none">${email}</a>`)}
              ${row("Phone", phone || "—")}
              ${row("Message", message)}
            </table>

            <div style="margin-top:24px;padding:16px;background:rgba(212,160,23,0.08);border-left:3px solid #d4a017;border-radius:0 8px 8px 0">
              <p style="margin:0;font-size:12px;color:rgba(255,255,255,0.5)">
                Reply directly to this email to respond to ${name} at <strong style="color:#d4a017">${email}</strong>.
              </p>
            </div>
          </td>
        </tr>

        <!-- Footer -->
        <tr>
          <td style="background:#080b22;padding:20px 40px;border-radius:0 0 16px 16px;border-top:1px solid rgba(255,255,255,0.08)">
            <p style="margin:0;font-size:11px;color:rgba(255,255,255,0.25);text-align:center">
              Sent via MJJGC website contact form · ${ts} IST
            </p>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`;
}
