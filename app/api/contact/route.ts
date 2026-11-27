import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const esc = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const label = (k: string) => k.replace(/_/g, " ");

function buildHtml(fields: Record<string, string>) {
  const name = esc(fields.Name || "");
  const email = esc(fields.Email || "");
  const interest = esc(fields.Interested_in || "General enquiry");
  const message = esc(fields.Message || "").replace(/\n/g, "<br>");
  const phone = fields.Phone ? esc(fields.Phone) : "";

  const when = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  });

  // Any extra fields (besides the main ones) are listed automatically
  const known = ["Name", "Email", "Interested_in", "Message", "Phone"];
  const extraRows = Object.entries(fields)
    .filter(([k]) => !k.startsWith("_") && !known.includes(k))
    .map(
      ([k, v]) => `
        <tr>
          <td style="padding:12px 0;border-bottom:1px solid #eef1f5;">
            <div style="font-size:11px;letter-spacing:1px;text-transform:uppercase;color:#8a94a6;font-weight:bold;">${esc(label(k))}</div>
            <div style="font-size:15px;color:#1b2430;margin-top:4px;">${esc(String(v))}</div>
          </td>
        </tr>`
    )
    .join("");

  const row = (title: string, value: string, link?: string) => `
        <tr>
          <td style="padding:12px 0;border-bottom:1px solid #eef1f5;">
            <div style="font-size:11px;letter-spacing:1px;text-transform:uppercase;color:#8a94a6;font-weight:bold;">${title}</div>
            <div style="font-size:15px;color:#1b2430;margin-top:4px;font-weight:600;">
              ${link ? `<a href="${link}" style="color:#0b3d6b;text-decoration:none;">${value}</a>` : value}
            </div>
          </td>
        </tr>`;

  return `<!DOCTYPE html>
<html>
<body style="margin:0;padding:0;background:#f3f5f9;font-family:Segoe UI,Helvetica,Arial,sans-serif;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">New enquiry from ${name} - ${interest}</div>
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f3f5f9;padding:28px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 8px 30px rgba(11,42,74,0.12);">

          <!-- Header -->
          <tr>
            <td style="background:#0b2a4a;background-image:linear-gradient(135deg,#0b2a4a 0%,#0b3d6b 100%);padding:34px 32px 28px;">
              <div style="font-size:12px;letter-spacing:3px;text-transform:uppercase;color:#f2b84b;font-weight:bold;">Shri Shyam Property</div>
              <div style="font-size:26px;line-height:1.25;color:#ffffff;font-weight:700;margin-top:10px;">New Website Enquiry</div>
              <div style="font-size:13px;color:#b9c7d8;margin-top:8px;">Received ${when} IST</div>
            </td>
          </tr>
          <tr><td style="height:4px;background:#f2b84b;font-size:0;line-height:0;">&nbsp;</td></tr>

          <!-- Interest badge -->
          <tr>
            <td style="padding:28px 32px 4px;">
              <span style="display:inline-block;background:#fff6e0;color:#8a5a00;border:1px solid #f2d089;border-radius:999px;padding:8px 16px;font-size:13px;font-weight:bold;">
                &#127968; ${interest}
              </span>
            </td>
          </tr>

          <!-- Details -->
          <tr>
            <td style="padding:8px 32px 0;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                ${row("Full name", name)}
                ${row("Email", email, `mailto:${email}`)}
                ${phone ? row("Phone", phone, `tel:${phone}`) : ""}
                ${extraRows}
              </table>
            </td>
          </tr>

          <!-- Message -->
          <tr>
            <td style="padding:22px 32px 6px;">
              <div style="font-size:11px;letter-spacing:1px;text-transform:uppercase;color:#8a94a6;font-weight:bold;margin-bottom:10px;">Message</div>
              <div style="background:#f7f9fc;border-left:4px solid #f2b84b;border-radius:8px;padding:18px 20px;font-size:15px;line-height:1.65;color:#1b2430;">
                ${message}
              </div>
            </td>
          </tr>

          <!-- Reply button -->
          <tr>
            <td align="center" style="padding:28px 32px 34px;">
              <a href="mailto:${email}?subject=${encodeURIComponent("Re: Your enquiry - Shri Shyam Property")}"
                 style="display:inline-block;background:#0b3d6b;color:#ffffff;text-decoration:none;font-weight:bold;font-size:15px;padding:14px 34px;border-radius:10px;">
                Reply to ${name.split(" ")[0] || "customer"} &rarr;
              </a>
              <div style="font-size:12px;color:#8a94a6;margin-top:12px;">Or simply hit Reply. It goes straight to ${email}</div>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#f7f9fc;padding:18px 32px;text-align:center;border-top:1px solid #eef1f5;">
              <div style="font-size:12px;color:#8a94a6;line-height:1.6;">
                Sent from the contact form at <a href="https://shrishyamproperty.com" style="color:#0b3d6b;text-decoration:none;font-weight:bold;">shrishyamproperty.com</a><br>
                Refinery Enclave &middot; New Eldeco, G T Road, Panipat, Haryana
              </div>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function buildText(fields: Record<string, string>) {
  return Object.entries(fields)
    .filter(([k]) => !k.startsWith("_"))
    .map(([k, v]) => `${label(k)}: ${v}`)
    .join("\n");
}

export async function POST(req: Request) {
  try {
    const { subject, fields } = (await req.json()) as {
      subject?: string;
      fields?: Record<string, string>;
    };

    if (!fields || !fields.Name || !fields.Email || !fields.Message) {
      return NextResponse.json(
        { success: false, error: "Missing fields" },
        { status: 400 }
      );
    }

    const user = process.env.GMAIL_USER;
    const pass = process.env.GMAIL_APP_PASSWORD;
    const to = process.env.CONTACT_TO || user;

    if (!user || !pass) {
      console.error("Missing GMAIL_USER / GMAIL_APP_PASSWORD env vars");
      return NextResponse.json(
        {
          success: false,
          error:
            "Server not configured: GMAIL_USER / GMAIL_APP_PASSWORD missing. Check .env.local and restart the server.",
        },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user, pass },
    });

    await transporter.sendMail({
      from: `"Shri Shyam Property" <${user}>`,
      to,
      replyTo: fields.Email,
      subject: subject || "New website enquiry",
      text: buildText(fields),
      html: buildHtml(fields),
    });

    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error("contact route error:", err);
    return NextResponse.json(
      { success: false, error: err?.message || String(err), code: err?.code },
      { status: 500 }
    );
  }
}