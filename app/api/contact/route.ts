import { Resend } from "resend";
import { validateContact } from "@/lib/contact";
import { site } from "@/data/site";

const TO = site.email; // tiptopconsultancy2@gmail.com
const DEFAULT_FROM = "Tip Top Consultancy Website <onboarding@resend.dev>";

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export async function POST(request: Request) {
  let payload: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > 20_000) {
      return Response.json({ ok: false, error: "Your message is too long." }, { status: 413 });
    }
    payload = JSON.parse(raw);
    if (!payload || typeof payload !== "object") throw new Error("bad body");
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (typeof payload.website === "string" && payload.website.trim() !== "") {
    return Response.json({ ok: true });
  }

  const { data, errors } = validateContact(payload);
  if (Object.keys(errors).length > 0) {
    return Response.json({ ok: false, error: "Please check the highlighted fields.", errors }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return Response.json(
      { ok: false, code: "not_configured", error: "Email isn't set up yet. You can send your message on WhatsApp instead." },
      { status: 503 },
    );
  }

  const resend = new Resend(apiKey);
  const from = process.env.RESEND_FROM_EMAIL || DEFAULT_FROM;
  const fullName = `${data.firstName} ${data.lastName}`;

  const text = [
    `Name: ${fullName}`,
    `Email: ${data.email}`,
    `Subject: ${data.subject}`,
    `Country: ${data.country}`,
    "",
    data.message,
  ].join("\n");

  const rows: [string, string][] = [
    ["Name", fullName],
    ["Email", data.email],
    ["Subject", data.subject],
    ["Country", data.country],
  ];
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#1a1f16">
<h2 style="color:#1a4d2e;margin:0 0 12px">New message from the website</h2>
<table style="border-collapse:collapse">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:4px 12px 4px 0;font-weight:bold;vertical-align:top">${k}</td><td style="padding:4px 0">${escapeHtml(v)}</td></tr>`,
    )
    .join("")}</table>
<p style="margin:16px 0 4px;font-weight:bold">Message</p>
<p style="white-space:pre-wrap;margin:0">${escapeHtml(data.message)}</p>
</div>`;

  try {
    const { error } = await resend.emails.send({
      from,
      to: [TO],
      replyTo: data.email,
      subject: `Website message: ${data.subject}`.slice(0, 200),
      text,
      html,
    });
    if (error) {
      console.error("Resend error:", error);
      return Response.json({ ok: false, error: "We couldn't send your message right now." }, { status: 502 });
    }
    return Response.json({ ok: true });
  } catch (err) {
    console.error("Contact form failed:", err);
    return Response.json({ ok: false, error: "We couldn't send your message right now." }, { status: 500 });
  }
}
