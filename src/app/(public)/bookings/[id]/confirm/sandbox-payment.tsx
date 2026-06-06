"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";

type Props = {
  bookingId: string;
  amount: number;
};

export function SandboxPayment({ bookingId, amount }: Props) {
  const [loading, setLoading] = useState(false);
  const [paid, setPaid] = useState(false);
  const router = useRouter();

  const handleSimulatePayment = async () => {
    setLoading(true);
    await fetch("/api/webhook/stripe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bookingId }),
    });
    setLoading(false);
    setPaid(true);
    router.refresh();
  };

  if (paid) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-2xl p-6 text-center">
        <p className="text-green-800 font-serif text-lg font-medium mb-1">Payment received!</p>
        <p className="text-green-700 font-sans text-sm">Your booking is confirmed.</p>
      </div>
    );
  }

  return (
    <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
      <h2 className="text-lg font-serif font-medium mb-2 text-blue-900">
        🧪 Sandbox Mode
      </h2>
      <p className="font-sans text-blue-800 text-sm mb-4">
        Click below to simulate a successful <strong>{formatPrice(amount)}</strong> card payment via Stripe.
        No real charge will be made.
      </p>
      <Button onClick={handleSimulatePayment} disabled={loading}>
        {loading ? "Processing..." : `Simulate Payment — ${formatPrice(amount)}`}
      </Button>
    </div>
  );
}
