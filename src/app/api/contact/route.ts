import { NextRequest, NextResponse } from "next/server";
import { store } from "@/lib/store";
import { contactSchema } from "@/lib/validations";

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

  return NextResponse.json({ ok: true });
}
