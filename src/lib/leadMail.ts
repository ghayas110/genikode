import nodemailer from "nodemailer";

// Shared by the contact and $400-offer forms: validates what visitors send,
// escapes it before it goes into the email HTML, and delivers it over Gmail.

const INBOX = "ghayas110@gmail.com";

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

/** Read one field as trimmed text, capped so nobody can send a huge payload. */
export function readField(data: unknown, key: string, max = 300): string {
  const value = (data as Record<string, unknown> | null)?.[key];
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);

export const isMailConfigured = () => Boolean(process.env.GMAIL_APP_PASSWORD);

type Lead = {
  heading: string;
  subject: string;
  fromName: string;
  replyTo: string;
  rows: [label: string, value: string][];
};

export async function sendLead({ heading, subject, fromName, replyTo, rows }: Lead) {
  const body = rows
    .map(
      ([label, value]) =>
        `<p><strong>${escapeHtml(label)}:</strong> ${escapeHtml(value || "Not provided").replace(/\n/g, "<br/>")}</p>`
    )
    .join("");

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: process.env.GMAIL_USER || INBOX,
      // Google shows the App Password as "xxxx xxxx xxxx xxxx". The spaces are
      // for display only and make sign-in fail, so strip them.
      pass: (process.env.GMAIL_APP_PASSWORD || "").replace(/\s+/g, ""),
    },
  });

  const info = await transporter.sendMail({
    from: `"${fromName}" <${INBOX}>`,
    to: INBOX,
    // Replying in Gmail goes to the person who filled in the form.
    replyTo,
    subject: subject.replace(/\s+/g, " "),
    html: `<div style="font-family:sans-serif;color:#222;max-width:600px;margin:0 auto">
      <h2 style="background:#0a7352;color:#f7fcfa;padding:20px;margin:0">${escapeHtml(heading)}</h2>
      <div style="padding:20px;border:1px solid #dce2de">${body}</div>
    </div>`,
  });
  console.log("Lead email sent: %s", info.messageId);
}
