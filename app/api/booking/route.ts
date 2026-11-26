import { validateBooking } from "@/lib/booking";

// Receives booking requests from the booking popup and the Contact page form.
//
// Where requests go: set BOOKING_WEBHOOK_URL (in .env.local, or the hosting provider's settings)
// to any endpoint that accepts a JSON POST — e.g. a Google Apps Script web app that writes to a
// Sheet, a Zapier/Make webhook that emails or WhatsApps the salon, or a form service.
// Without it, requests are only logged in development, and production returns an error so
// visitors are told to call or WhatsApp instead of thinking their request was received.
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Hidden "website" field: real visitors never fill it, spam bots usually do.
  if (typeof body.website === "string" && body.website) return Response.json({ ok: true });

  const { data, errors } = validateBooking(body);
  if (errors.length) return Response.json({ ok: false, error: errors[0] }, { status: 400 });

  const webhook = process.env.BOOKING_WEBHOOK_URL;
  if (!webhook) {
    if (process.env.NODE_ENV !== "production") {
      console.log("[booking] BOOKING_WEBHOOK_URL is not set; request not delivered:", data);
      return Response.json({ ok: true });
    }
    return Response.json({ ok: false, error: "Online booking isn't set up yet." }, { status: 503 });
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, submittedAt: new Date().toISOString() }),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
  } catch (err) {
    console.error("[booking] Could not deliver request:", err);
    return Response.json({ ok: false, error: "We couldn't send your request." }, { status: 502 });
  }

  return Response.json({ ok: true });
}
