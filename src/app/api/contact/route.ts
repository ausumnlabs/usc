import { NextResponse } from "next/server";

type Payload = {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  topic?: string;
  message?: string;
};

const clean = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Payload;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const data = {
    firstName: clean(body.firstName, 80),
    lastName: clean(body.lastName, 80),
    email: clean(body.email, 160),
    phone: clean(body.phone, 30),
    topic: clean(body.topic, 80),
    message: clean(body.message, 5000),
  };

  if (!data.firstName || !data.email || !data.message) {
    return NextResponse.json({ error: "Please fill in your name, email and message." }, { status: 422 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 422 });
  }

  // Delivery: if RESEND_API_KEY is configured, email the enquiry to CONTACT_TO (defaults to hello@uscfoundation.org).
  const key = process.env.RESEND_API_KEY;
  if (key) {
    const to = process.env.CONTACT_TO || "hello@uscfoundation.org";
    const from = process.env.CONTACT_FROM || "USC Foundation Website <onboarding@resend.dev>";
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email,
        subject: `New enquiry: ${data.topic || "General"} — ${data.firstName} ${data.lastName}`.trim(),
        text: [
          `Name: ${data.firstName} ${data.lastName}`,
          `Email: ${data.email}`,
          `Phone: ${data.phone || "—"}`,
          `Topic: ${data.topic || "—"}`,
          "",
          data.message,
        ].join("\n"),
      }),
    });
    if (!res.ok) {
      return NextResponse.json({ error: "We couldn't send your message right now. Please try WhatsApp or email." }, { status: 502 });
    }
  } else {
    console.info("[contact] enquiry received (no RESEND_API_KEY set):", data);
  }

  return NextResponse.json({ ok: true });
}
