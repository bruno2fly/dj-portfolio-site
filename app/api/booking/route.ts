import { NextResponse } from "next/server";
import { artist } from "@/content/artist";
import { EMPTY_BOOKING, validateBooking, type BookingRequest } from "@/lib/booking";

/**
 * Booking form endpoint.
 * Sends with Resend if RESEND_API_KEY is set, otherwise forwards to Formspree
 * if FORMSPREE_ENDPOINT is set. See .env.example.
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (typeof body.company === "string" && body.company.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const data = { ...EMPTY_BOOKING } as BookingRequest;
  for (const key of Object.keys(EMPTY_BOOKING) as (keyof BookingRequest)[]) {
    if (typeof body[key] === "string") data[key] = (body[key] as string).trim();
  }

  const errors = validateBooking(data);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ error: "Please check the form.", errors }, { status: 422 });
  }

  const subject = `Booking request: ${data.venue}, ${data.city} (${data.date})`;
  const text = [
    `Name:    ${data.name}`,
    `Email:   ${data.email}`,
    `Event:   ${data.venue}`,
    `City:    ${data.city}`,
    `Date:    ${data.date}`,
    "",
    data.message,
  ].join("\n");

  const { RESEND_API_KEY, FORMSPREE_ENDPOINT } = process.env;

  try {
    if (RESEND_API_KEY) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.BOOKING_FROM_EMAIL || "Booking <onboarding@resend.dev>",
          to: [process.env.BOOKING_TO_EMAIL || artist.bookingEmail],
          reply_to: data.email,
          subject,
          text,
        }),
      });
      if (!res.ok) throw new Error(`Resend responded ${res.status}: ${await res.text()}`);
      return NextResponse.json({ ok: true });
    }

    if (FORMSPREE_ENDPOINT) {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, _subject: subject, _replyto: data.email }),
      });
      if (!res.ok) throw new Error(`Formspree responded ${res.status}`);
      return NextResponse.json({ ok: true });
    }
  } catch (err) {
    console.error("[booking] send failed:", err);
    return NextResponse.json(
      { error: "The message could not be sent. Please email instead." },
      { status: 502 },
    );
  }

  // No provider configured.
  if (process.env.NODE_ENV !== "production") {
    console.info("[booking] No email provider configured. Request received:\n" + text);
    return NextResponse.json({ ok: true, dev: true });
  }
  console.error("[booking] No email provider configured. Set RESEND_API_KEY or FORMSPREE_ENDPOINT.");
  return NextResponse.json(
    { error: "The form is not connected yet. Please email instead." },
    { status: 503 },
  );
}
