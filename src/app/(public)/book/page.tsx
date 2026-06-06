"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { BookingForm } from "@/components/features/booking-form";
import { cn } from "@/lib/utils";
import { Suspense } from "react";

function generateNextDays(count: number) {
  const days: { date: Date; label: string; full: string }[] = [];
  const now = new Date();
  for (let i = 0; i < count; i++) {
    const d = new Date(now);
    d.setDate(d.getDate() + i);
    const opts: Intl.DateTimeFormatOptions = { weekday: "short", month: "short", day: "numeric" };
    const label = d.toLocaleDateString("en-US", opts);
    const full = d.toISOString().split("T")[0];
    days.push({ date: d, label, full });
  }
  return days;
}

type TimeSlot = {
  id: string;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  maxBookings: number;
  active: boolean;
};

function BookingContent() {
  const searchParams = useSearchParams();
  const serviceType = searchParams.get("type") || "yoga";

  const days = generateNextDays(14);
  const [selectedDate, setSelectedDate] = useState(days[0]?.full || "");
  const [selectedTime, setSelectedTime] = useState("");
  const [slots, setSlots] = useState<TimeSlot[]>([]);
  const [step, setStep] = useState<"datetime" | "details">("datetime");

  useEffect(() => {
    async function fetchSlots() {
      try {
        const res = await fetch("/api/availability");
        const data = await res.json();
        setSlots(data);
      } catch {
        // Default slots if API not available — weekdays 9am–5pm
        const defaults: TimeSlot[] = [];
        for (let d = 1; d <= 5; d++) {
          for (let h = 9; h <= 16; h++) {
            defaults.push({
              id: `default-${d}-${h}`,
              dayOfWeek: d,
              startTime: `${String(h).padStart(2, "0")}:00`,
              endTime: `${String(h + 1).padStart(2, "0")}:00`,
              maxBookings: 2,
              active: true,
            });
          }
        }
        setSlots(defaults);
      }
    }
    fetchSlots();
  }, []);

  const selectedDateObj = days.find((d) => d.full === selectedDate);
  const dayOfWeek = selectedDateObj?.date.getDay() ?? -1;

  const availableTimes = slots
    .filter((s) => s.dayOfWeek === dayOfWeek && s.active)
    .map((s) => s.startTime)
    .sort();

  const selectedDateTime = selectedDate && selectedTime
    ? `${selectedDate}T${selectedTime}:00`
    : "";

  const pricing: Record<string, { label: string; amount: number }> = {
    yoga: { label: "Private Yoga Session (60 min)", amount: 7500 },
    "yoga-group": { label: "Group Yoga Class (60 min)", amount: 2500 },
    meditation: { label: "Meditation Session", amount: 0 },
    jyotisha: { label: "Jyotisha Consultation", amount: 15000 },
  };

  const selectedPricing = pricing[serviceType] || pricing.yoga;

  return (
    <div className="max-w-[640px] mx-auto px-5 py-12">
      <p className="text-xs font-sans tracking-widest uppercase text-accent mb-4">Book a session</p>
      <h1 className="text-[clamp(32px,4vw,48px)] leading-tight font-serif font-medium mb-2">
        {selectedPricing.label}
      </h1>
      {selectedPricing.amount > 0 && (
        <p className="text-lg font-sans text-accent-dark font-bold mb-6">
          ${(selectedPricing.amount / 100).toFixed(2)}
        </p>
      )}
      {selectedPricing.amount === 0 && (
        <p className="text-lg font-sans text-muted mb-6">Free</p>
      )}

      {step === "datetime" && (
        <>
          <div className="mb-6">
            <h2 className="text-lg font-serif font-medium mb-3">1. Pick a date</h2>
            <div className="flex gap-2 overflow-x-auto pb-2 snap-x">
              {days.map((day) => (
                <button
                  key={day.full}
                  onClick={() => {
                    setSelectedDate(day.full);
                    setSelectedTime("");
                  }}
                  className={cn(
                    "snap-start shrink-0 px-4 py-3 rounded-xl border text-sm font-sans transition-colors min-w-[90px] text-center",
                    selectedDate === day.full
                      ? "bg-accent text-white border-accent"
                      : "border-line text-ink hover:bg-warm"
                  )}
                >
                  {day.label}
                </button>
              ))}
            </div>
          </div>

          {selectedDate && (
            <div className="mb-8">
              <h2 className="text-lg font-serif font-medium mb-3">2. Pick a time</h2>
              {availableTimes.length === 0 ? (
                <p className="text-sm text-muted font-sans">No available times for this date.</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {availableTimes.map((time) => (
                    <button
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={cn(
                        "px-5 py-2.5 rounded-full border text-sm font-sans transition-colors",
                        selectedTime === time
                          ? "bg-accent text-white border-accent"
                          : "border-line text-ink hover:bg-warm"
                      )}
                    >
                      {new Date(`2000-01-01T${time}`).toLocaleTimeString("en-US", {
                        hour: "numeric",
                        minute: "2-digit",
                      })}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          <button
            onClick={() => setStep("details")}
            disabled={!selectedTime}
            className="inline-flex items-center justify-center rounded-full px-6 py-3.5 text-sm font-sans font-medium bg-accent text-white hover:bg-accent-dark border border-accent transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Continue to Details
          </button>
        </>
      )}

      {step === "details" && (
        <>
          <div className="mb-6 p-4 bg-warm rounded-2xl border border-line">
            <p className="text-sm font-sans text-muted">Your session</p>
            <p className="font-serif text-lg font-medium">
              {selectedDateObj?.label} &middot;{" "}
              {selectedTime &&
                new Date(`2000-01-01T${selectedTime}`).toLocaleTimeString("en-US", {
                  hour: "numeric",
                  minute: "2-digit",
                })}
            </p>
          </div>

          <BookingForm
            selectedSlot={selectedDateTime}
            onComplete={(bookingId) => {
              window.location.href = `/bookings/${bookingId}/confirm`;
            }}
          />

          <button
            onClick={() => setStep("datetime")}
            className="mt-4 text-sm font-sans text-muted hover:text-ink underline"
          >
            ← Change date or time
          </button>
        </>
      )}
    </div>
  );
}

export default function BookPage() {
  return (
    <Suspense fallback={<div className="max-w-[640px] mx-auto px-5 py-20 text-center text-muted">Loading...</div>}>
      <BookingContent />
    </Suspense>
  );
}
