"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { bookingSchema, type BookingInput } from "@/lib/validations";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";

type BookingFormProps = {
  selectedSlot: string;
  onComplete: (bookingId: string) => void;
};

export function BookingForm({ selectedSlot, onComplete }: BookingFormProps) {
  const [paymentMethod, setPaymentMethod] = useState<string>("stripe");
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BookingInput>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      dateTime: selectedSlot,
      serviceType: "yoga",
      paymentMethod: "stripe",
    },
  });

  const onSubmit = async (data: BookingInput) => {
    setSubmitting(true);
    const res = await fetch("/api/create-checkout-session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, paymentMethod }),
    });
    const result = await res.json();

    if (result.sandbox) {
      window.location.href = `/bookings/${result.bookingId}/confirm`;
    } else if (result.url) {
      window.location.href = result.url;
    } else if (result.id) {
      onComplete(result.id);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div>
        <label htmlFor="name" className="block text-sm font-sans font-medium mb-1.5">Name</label>
        <Input id="name" {...register("name")} />
        {errors.name && <p className="text-sm text-red-600 mt-1">{errors.name.message}</p>}
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-sans font-medium mb-1.5">Email</label>
        <Input id="email" type="email" {...register("email")} />
        {errors.email && <p className="text-sm text-red-600 mt-1">{errors.email.message}</p>}
      </div>

      <div>
        <label htmlFor="phone" className="block text-sm font-sans font-medium mb-1.5">Phone (optional)</label>
        <Input id="phone" {...register("phone")} />
      </div>

      <div>
        <label htmlFor="notes" className="block text-sm font-sans font-medium mb-1.5">Notes (optional)</label>
        <Input id="notes" {...register("notes")} />
      </div>

      <div>
        <p className="text-sm font-sans font-medium mb-2">Payment method</p>
        <div className="flex flex-wrap gap-3">
          {["stripe", "venmo", "zelle"].map((method) => (
            <label
              key={method}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-full border cursor-pointer text-sm font-sans transition-colors ${
                paymentMethod === method
                  ? "bg-accent text-white border-accent"
                  : "border-line text-ink hover:bg-warm"
              }`}
            >
              <input
                type="radio"
                name="paymentMethod"
                value={method}
                checked={paymentMethod === method}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="sr-only"
              />
              {method === "stripe" && "Card (Stripe)"}
              {method === "venmo" && "Venmo"}
              {method === "zelle" && "Zelle"}
            </label>
          ))}
        </div>
      </div>

      <Button type="submit" disabled={submitting}>
        {submitting ? "Processing..." : paymentMethod === "stripe" ? "Proceed to Payment" : "Confirm Booking"}
      </Button>
    </form>
  );
}
