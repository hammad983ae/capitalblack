import { NextResponse } from "next/server";
import { forms, type FormKind, validate } from "@/lib/forms";
import { site } from "@/lib/site";

export const runtime = "nodejs";

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/**
 * Receives booking and corporate-account submissions and emails them to the office.
 *
 * Delivery uses the Resend HTTP API when these are set:
 *   RESEND_API_KEY      – API key
 *   INQUIRY_TO_EMAIL    – where submissions go (comma-separated for several)
 *   INQUIRY_FROM_EMAIL  – verified sender, e.g. "Capital Black Car <bookings@capitalblackcar.llc>"
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const kind = body.kind as FormKind;
  if (!(kind in forms)) return NextResponse.json({ ok: false, error: "Unknown form." }, { status: 400 });

  // Honeypot: real visitors never fill this hidden field. Pretend success for bots.
  if (typeof body.website === "string" && body.website.trim()) return NextResponse.json({ ok: true });

  const { fields, subject } = forms[kind];
  const { values, errors, ok } = validate(fields, body);
  if (!ok) return NextResponse.json({ ok: false, errors }, { status: 422 });

  const key = process.env.RESEND_API_KEY;
  const to = process.env.INQUIRY_TO_EMAIL;
  const from = process.env.INQUIRY_FROM_EMAIL;

  if (!key || !to || !from) {
    console.error("[inquiry] Email delivery is not configured; submission not sent.", { kind });
    return NextResponse.json(
      {
        ok: false,
        error: `Online booking is temporarily unavailable. Please call ${site.phones.office.display} or ${site.phones.mobile.display}.`,
      },
      { status: 503 },
    );
  }

  const rows = fields
    .map(
      (f) =>
        `<tr><td style="padding:6px 16px 6px 0;color:#777;vertical-align:top">${escape(f.label)}</td><td style="padding:6px 0">${escape(values[f.name] || "—").replace(/\n/g, "<br>")}</td></tr>`,
    )
    .join("");
  const text = fields.map((f) => `${f.label}: ${values[f.name] || "—"}`).join("\n");
  const who = kind === "booking" ? `${values.firstName} ${values.lastName}` : values.company;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: to.split(",").map((s) => s.trim()),
      reply_to: values.email,
      subject: `${subject} — ${who}`,
      html: `<h2 style="font-family:Georgia,serif">${escape(subject)}</h2><table style="font-family:Arial,sans-serif;font-size:14px">${rows}</table>`,
      text,
    }),
  });

  if (!res.ok) {
    console.error("[inquiry] Email provider error", res.status, await res.text().catch(() => ""));
    return NextResponse.json(
      { ok: false, error: `We couldn't send your request. Please call ${site.phones.office.display}.` },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
