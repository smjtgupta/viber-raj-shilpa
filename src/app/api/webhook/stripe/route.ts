import { NextRequest, NextResponse } from "next/server";
import { store } from "@/lib/store";

const isSandbox = process.env.NEXT_PUBLIC_SANDBOX_MODE === "true";

export async function POST(req: NextRequest) {
  if (isSandbox) {
    const body = await req.json();
    const { bookingId } = body;
    if (bookingId) {
      store.bookings.update(bookingId, { status: "paid" });
    }
    return NextResponse.json({ received: true });
  }

  const Stripe = await import("stripe");
  const stripe = new Stripe.default(process.env.STRIPE_SECRET_KEY!);

  const sig = req.headers.get("stripe-signature")!;
  const buf = await req.text();

  let event;
  try {
    event = stripe.webhooks.constructEvent(buf, sig, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as any;
    const bookingId = session.metadata?.bookingId;
    if (bookingId) {
      store.bookings.update(bookingId, {
        status: "paid",
        paymentIntentId: session.payment_intent as string,
      });
    }
  }

  return NextResponse.json({ received: true });
}
