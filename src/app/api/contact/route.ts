import { NextRequest, NextResponse } from "next/server";
import { store } from "@/lib/store";
import { contactSchema } from "@/lib/validations";
import { sendAdminNotification } from "@/lib/email";

export async function POST(req: NextRequest) {
  const body = await req.json();

  if (body.website) {
    return NextResponse.json({ ok: true });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  store.contactSubmissions.create(parsed.data);
  sendAdminNotification("contact", {
    name: parsed.data.name,
    email: parsed.data.email,
    phone: parsed.data.phone || "—",
    subject: parsed.data.subject,
    message: parsed.data.message.slice(0, 100) + (parsed.data.message.length > 100 ? "..." : ""),
  });

  return NextResponse.json({ ok: true });
}
