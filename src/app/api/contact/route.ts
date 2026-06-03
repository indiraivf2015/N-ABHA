import { NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";
import { clinic } from "@/config/clinic";

const contactSchema = z.object({
  name: z.string().min(1).max(120),
  email: z.string().email().max(200),
  phone: z.string().max(30).optional(),
  message: z.string().min(1).max(5000),
  website: z.string().max(0).optional(),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid form data" }, { status: 400 });
  }

  const { name, email, phone, message, website } = parsed.data;

  if (website) {
    return NextResponse.json({ ok: true });
  }

  const to = process.env.CONTACT_EMAIL ?? clinic.email;
  const from = process.env.RESEND_FROM ?? "Abha Surgy Centre <onboarding@resend.dev>";

  if (process.env.RESEND_API_KEY) {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: email,
      subject: `Contact form: ${name}`,
      text: [`Name: ${name}`, `Email: ${email}`, phone ? `Phone: ${phone}` : null, "", message]
        .filter(Boolean)
        .join("\n"),
    });

    if (error) {
      return NextResponse.json({ error: "Unable to send email" }, { status: 502 });
    }
  }

  return NextResponse.json({ ok: true });
}
