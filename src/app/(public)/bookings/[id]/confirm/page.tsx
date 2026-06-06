import { store } from "@/lib/store";
import { formatDate, formatPrice } from "@/lib/utils";
import { SandboxPayment } from "./sandbox-payment";

type Props = {
  params: Promise<{ id: string }>;
};

const isSandbox = process.env.NEXT_PUBLIC_SANDBOX_MODE === "true";

export default async function BookingConfirmPage({ params }: Props) {
  const { id } = await params;
  const booking = store.bookings.findUnique(id);

  if (!booking) {
    return (
      <div className="max-w-[600px] mx-auto px-5 py-20 text-center">
        <h1 className="text-3xl font-serif font-medium mb-4">Booking not found</h1>
        <p className="text-muted font-sans">No booking with this ID was found.</p>
      </div>
    );
  }

  return (
    <div className="max-w-[600px] mx-auto px-5 py-16">
      <h1 className="text-3xl font-serif font-medium mb-4">Booking Confirmed</h1>
      <p className="text-lg text-muted font-sans mb-6">
        Thank you, {booking.name}. Here&rsquo;s your session summary:
      </p>

      <div className="bg-card border border-line rounded-2xl p-6 space-y-3 font-sans">
        <div className="flex justify-between">
          <span className="text-muted">Service</span>
          <span className="font-medium capitalize">{booking.serviceType}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted">Date &amp; Time</span>
          <span className="font-medium">{formatDate(booking.dateTime)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted">Amount</span>
          <span className="font-medium">{formatPrice(booking.amount)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted">Payment</span>
          <span className="font-medium capitalize">{booking.paymentMethod || "—"}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted">Status</span>
          <span
            className={`font-medium ${
              booking.status === "paid"
                ? "text-green-700"
                : booking.status === "awaiting-verification"
                  ? "text-yellow-700"
                  : "text-accent-dark"
            }`}
          >
            {booking.status === "paid"
              ? "Paid"
              : booking.status === "awaiting-verification"
                ? "Awaiting verification"
                : "Pending"}
          </span>
        </div>
      </div>

      {booking.status === "pending" && (
        <div className="mt-6 space-y-4">
          {booking.paymentMethod === "stripe" && isSandbox && (
            <SandboxPayment bookingId={booking.id} amount={booking.amount} />
          )}

          {booking.paymentMethod === "venmo" && (
            <div className="bg-warm border border-line rounded-2xl p-6">
              <h2 className="text-lg font-serif font-medium mb-2">Pay with Venmo</h2>
              <p className="font-sans text-muted text-sm mb-3">
                Send <strong>{formatPrice(booking.amount)}</strong> to:
              </p>
              <p className="font-sans text-accent-dark font-bold text-lg">
                {process.env.NEXT_PUBLIC_VENMO_HANDLE || "@RajMehta"}
              </p>
              <p className="font-sans text-muted text-sm mt-3">
                After sending, refresh this page and the status will update once verified.
              </p>
            </div>
          )}

          {booking.paymentMethod === "zelle" && (
            <div className="bg-warm border border-line rounded-2xl p-6">
              <h2 className="text-lg font-serif font-medium mb-2">Pay with Zelle</h2>
              <p className="font-sans text-muted text-sm mb-3">
                Send <strong>{formatPrice(booking.amount)}</strong> to:
              </p>
              <p className="font-sans text-accent-dark font-bold">
                {process.env.NEXT_PUBLIC_ZELLE_EMAIL || "raj@example.com"}
              </p>
              <p className="font-sans text-accent-dark">
                Name: {process.env.NEXT_PUBLIC_ZELLE_NAME || "Raj Mehta"}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
