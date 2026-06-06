import { NextRequest, NextResponse } from "next/server";
import { store } from "@/lib/store";
import { sendBookingConfirmation, sendAdminNotification } from "@/lib/email";

const isSandbox = process.env.NEXT_PUBLIC_SANDBOX_MODE === "true";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { name, email, phone, dateTime, notes, serviceType, paymentMethod } = body;

  const amount =
    serviceType === "yoga-group" ? 2500 :
    serviceType === "jyotisha" ? 15000 :
    serviceType === "meditation" ? 0 :
    7500;

  const booking = store.bookings.create({
    name,
    email,
    phone: phone || null,
    serviceType,
    dateTime,
    amount,
    status: "pending",
    paymentMethod: paymentMethod || null,
    notes: notes || null,
  });

  sendBookingConfirmation(booking);
  sendAdminNotification("booking", {
    name: booking.name,
    email: booking.email,
    service: booking.serviceType,
    date: new Date(booking.dateTime).toLocaleString(),
    amount: `$${(booking.amount / 100).toFixed(2)}`,
    payment: booking.paymentMethod || "—",
  });

  if (paymentMethod === "stripe") {
    if (isSandbox) {
      return NextResponse.json({
        sandbox: true,
        bookingId: booking.id,
        url: `/checkout/${booking.id}`,
      });
    }

    const Stripe = await import("stripe");
    const stripe = new Stripe.default(process.env.STRIPE_SECRET_KEY!);
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: `${serviceType} session`,
              description: `Booking for ${name} on ${new Date(dateTime).toLocaleString()}`,
            },
            unit_amount: booking.amount,
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      metadata: { bookingId: booking.id },
      success_url: `${req.headers.get("origin")}/bookings/${booking.id}/confirm`,
      cancel_url: `${req.headers.get("origin")}/book`,
    });

    store.bookings.update(booking.id, { paymentIntentId: session.id });
    return NextResponse.json({ url: session.url });
  }

  return NextResponse.json({ id: booking.id });
}
