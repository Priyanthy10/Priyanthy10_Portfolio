import fs from "node:fs";
import path from "node:path";
import nodemailer from "nodemailer";

export interface ContactMailInput {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

const DEFAULT_RECIPIENT = "pirijanthyp@gmail.com";

/**
 * Loads key=value pairs from .env.local / .env into process.env when running in Node
 * (Vite only exposes VITE_* vars to import.meta.env, not non-prefixed secrets to process.env).
 */
function ensureEnvLoaded(): void {
  const candidates = [".env.local", ".env"];
  for (const file of candidates) {
    const filePath = path.resolve(process.cwd(), file);
    if (!fs.existsSync(filePath)) continue;

    const raw = fs.readFileSync(filePath, "utf8");
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eqIdx = trimmed.indexOf("=");
      if (eqIdx <= 0) continue;

      const key = trimmed.slice(0, eqIdx).trim();
      let val = trimmed.slice(eqIdx + 1).trim();
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }

      if (process.env[key] === undefined || process.env[key] === "") {
        process.env[key] = val;
      }
    }
  }
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Sends a portfolio contact form submission to the owner's Gmail via SMTP. */
export async function sendContactMail(input: ContactMailInput): Promise<void> {
  ensureEnvLoaded();

  const gmailUser = (process.env["GMAIL_USER"] || DEFAULT_RECIPIENT).trim();
  const rawAppPassword = process.env["GMAIL_APP_PASSWORD"] ?? "";
  const appPassword = rawAppPassword.replace(/\s+/g, "");
  const toEmail = (process.env["CONTACT_TO_EMAIL"] || gmailUser).trim();

  if (!appPassword || appPassword === "your-16-char-app-password") {
    throw new Error(
      "Email service is not configured yet. Add your Google App Password as GMAIL_APP_PASSWORD in .env.local and try again.",
    );
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: gmailUser,
      pass: appPassword,
    },
  });

  const cleanSubject = input.subject?.trim()
    ? `[Portfolio] ${input.subject.trim()}`
    : `[Portfolio] New message from ${input.name}`;

  const textBody = [
    `New contact form submission from your portfolio`,
    ``,
    `Name:    ${input.name}`,
    `Email:   ${input.email}`,
    `Subject: ${input.subject?.trim() || "(none)"}`,
    ``,
    `Message:`,
    input.message,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: system-ui, -apple-system, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e5e5e5;">
      <p style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.15em; color: #666; margin: 0 0 12px;">
        Portfolio Contact Message
      </p>
      <h2 style="margin: 0 0 20px; font-size: 20px;">${escapeHtml(cleanSubject)}</h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
        <tr>
          <td style="padding: 8px 0; color: #666; width: 90px; vertical-align: top;"><strong>Name</strong></td>
          <td style="padding: 8px 0;">${escapeHtml(input.name)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #666; vertical-align: top;"><strong>Email</strong></td>
          <td style="padding: 8px 0;"><a href="mailto:${escapeHtml(input.email)}">${escapeHtml(input.email)}</a></td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #666; vertical-align: top;"><strong>Subject</strong></td>
          <td style="padding: 8px 0;">${escapeHtml(input.subject?.trim() || "(none)")}</td>
        </tr>
      </table>
      <div style="padding: 16px; background: #f7f7f7; border-left: 3px solid #111; white-space: pre-wrap; line-height: 1.6;">
        ${escapeHtml(input.message)}
      </div>
    </div>
  `;

  await transporter.sendMail({
    from: `"Portfolio Contact" <${gmailUser}>`,
    to: toEmail,
    replyTo: `"${input.name.replace(/"/g, "")}" <${input.email}>`,
    subject: cleanSubject,
    text: textBody,
    html: htmlBody,
  });
}
